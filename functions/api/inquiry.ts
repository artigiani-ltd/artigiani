import { renderInquiryEmail } from "../_lib/inquiry-email";
import { verifyInquiryChallenge } from "../_lib/verify-inquiry-challenge";

interface Env {
  RESEND_API_KEY: string;
  EMAIL_FROM: string;
  EMAIL_TO?: string;
  TURNSTILE_SECRET_KEY: string;
}

const limits = {
  name: 120,
  email: 254,
  phone: 50,
  subject: 200,
  description: 10_000,
};
const securityHeaders = {
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
};

function reply(status: number, error: string) {
  return Response.json({ error }, { status, headers: securityHeaders });
}

async function readBody(request: Request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 32 * 1024) {
      await reader.cancel();
      throw new RangeError("Request too large");
    }
    chunks.push(value);
  }
  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.length;
  }
  return JSON.parse(new TextDecoder().decode(body)) as unknown;
}

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  if (request.method !== "POST") {
    const response = reply(405, "Use POST to submit an inquiry.");
    response.headers.set("Allow", "POST");
    return response;
  }
  const url = new URL(request.url);
  if (request.headers.get("Origin") !== url.origin) {
    return reply(403, "Please submit the form from this website.");
  }
  if (
    request.headers.get("Content-Type")?.split(";")[0].trim() !==
    "application/json"
  ) {
    return reply(415, "Send a JSON inquiry.");
  }
  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    return reply(
      error instanceof RangeError ? 413 : 400,
      "The inquiry could not be read. Check its size and try again.",
    );
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return reply(400, "Please complete the inquiry form.");
  }
  const input = body as Record<string, unknown>;
  if (input.website !== "")
    return reply(400, "The inquiry could not be submitted.");
  if (
    typeof input.submissionId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      input.submissionId,
    )
  ) {
    return reply(400, "Please refresh the page and try again.");
  }
  const fields: Record<string, string> = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = input[key];
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.trim().length > limit ||
      (key !== "description" && /\p{Cc}/u.test(value))
    ) {
      return reply(
        400,
        `Please enter a valid ${key} (up to ${limit} characters).`,
      );
    }
    fields[key] = value.trim();
  }
  if (!/^[^\s<>@,;:"]+@[^\s<>@,;:"]+\.[^\s<>@,;:"]+$/.test(fields.email)) {
    return reply(400, "Please enter a valid email address.");
  }
  const recipient =
    url.hostname === "artigiani.design" ||
    url.hostname === "www.artigiani.design"
      ? "info@artigiani.design"
      : env.EMAIL_TO;
  if (
    !env.RESEND_API_KEY ||
    !env.EMAIL_FROM ||
    !recipient ||
    !env.TURNSTILE_SECRET_KEY
  ) {
    console.error("inquiry_configuration_missing");
    return reply(
      503,
      "The inquiry service is unavailable. Please email or call us directly.",
    );
  }
  if (
    typeof input.challengeToken !== "string" ||
    !input.challengeToken ||
    input.challengeToken.length > 2048
  ) {
    return reply(400, "Please complete the verification and try again.");
  }
  const verificationStarted = Date.now();
  const verification = await verifyInquiryChallenge(
    request,
    input.challengeToken,
    env.TURNSTILE_SECRET_KEY,
  );
  if (verification !== "verified") {
    return reply(
      verification === "invalid" ? 403 : 503,
      verification === "invalid"
        ? "Please complete a new verification and try again."
        : "Verification is temporarily unavailable. Please try again shortly.",
    );
  }
  const started = Date.now();
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `inquiry/${input.submissionId}`,
      },
      body: JSON.stringify({
        from: env.EMAIL_FROM,
        to: [recipient],
        reply_to: fields.email,
        subject: `Artigiani inquiry: ${fields.subject}`,
        html: renderInquiryEmail({
          name: fields.name,
          email: fields.email,
          phone: fields.phone,
          subject: fields.subject,
          description: fields.description,
        }),
        text: `Name: ${fields.name}\nEmail: ${fields.email}\nPhone: ${fields.phone}\nSubject: ${fields.subject}\n\n${fields.description}`,
      }),
    });
    if (!response.ok) {
      console.error("inquiry_provider_error", {
        status: response.status,
        elapsedMs: Date.now() - started,
      });
      return reply(
        502,
        "The email service could not accept your inquiry. Please try again shortly.",
      );
    }
    const result: unknown = await response.json();
    if (
      !result ||
      typeof result !== "object" ||
      !("id" in result) ||
      typeof result.id !== "string" ||
      !result.id
    ) {
      throw new Error("Invalid provider response");
    }
    const verificationMs = started - verificationStarted;
    const elapsedMs = Date.now() - started;
    console.info("inquiry_accepted", {
      messageId: result.id,
      verificationMs,
      elapsedMs,
    });
    return Response.json(
      { messageId: result.id },
      {
        headers: {
          ...securityHeaders,
          "Server-Timing": `verification;dur=${verificationMs}, resend;dur=${elapsedMs}`,
        },
      },
    );
  } catch (error) {
    const timedOut =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");
    console.error(timedOut ? "inquiry_timeout" : "inquiry_network_error", {
      elapsedMs: Date.now() - started,
    });
    return reply(
      timedOut ? 504 : 502,
      "We could not confirm your inquiry was accepted. Please retry with the same details.",
    );
  }
};
