import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { onRequest } from "./inquiry";
import { verifyInquiryChallenge } from "../_lib/verify-inquiry-challenge";

vi.mock("../_lib/verify-inquiry-challenge", () => ({
  verifyInquiryChallenge: vi.fn(),
}));

const env = {
  RESEND_API_KEY: "re_test",
  EMAIL_FROM: "Artigiani <notifications@artigiani.design>",
  EMAIL_TO: "staging@example.com",
  TURNSTILE_SECRET_KEY: "test-secret",
};
const fields = {
  name: "Test Visitor",
  email: "visitor@example.com",
  phone: "+39 123456789",
  subject: "Wall art",
  description: "An inquiry about a large artwork.",
  website: "",
  submissionId: "b6992c7e-5a96-467c-9e69-691426e986dd",
  challengeToken: "test-token",
};

function submit(
  body: unknown = fields,
  overrides: RequestInit = {},
  bindings = env,
  origin = "https://artigiani.design",
) {
  const request = new Request(`${origin}/api/inquiry`, {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    ...overrides,
  });
  return onRequest({ request, env: bindings } as Parameters<
    typeof onRequest
  >[0]);
}

describe("inquiry endpoint", () => {
  const provider = vi.fn<typeof fetch>();
  beforeEach(() => {
    vi.mocked(verifyInquiryChallenge).mockResolvedValue("verified");
    vi.stubGlobal("fetch", provider);
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    provider.mockResolvedValue(Response.json({ id: "email-123" }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    provider.mockReset();
  });

  it("sends production inquiries to Artigiani and replies to the visitor", async () => {
    const response = await submit({
      ...fields,
      to: "attacker@example.com",
      name: "  Test Visitor  ",
    });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ messageId: "email-123" });
    const [url, options] = provider.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(options?.redirect).toBe("manual");
    expect(response.headers.get("Server-Timing")).toMatch(
      /^verification;dur=\d+, resend;dur=\d+$/,
    );
    expect(JSON.parse(String(options?.body))).toMatchObject({
      from: env.EMAIL_FROM,
      to: ["info@artigiani.design"],
      reply_to: fields.email,
      html: expect.stringContaining("New website inquiry"),
      text: expect.stringContaining("Name: Test Visitor\n"),
    });
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it("addresses both reply actions to the submitted visitor email", async () => {
    const email = "maria+studio@example.org";
    await submit({
      ...fields,
      email: `  ${email}  `,
      reply_to: "other@example.com",
    });
    const message = JSON.parse(String(provider.mock.calls[0][1]?.body));
    expect(message.reply_to).toBe(email);
    const link = message.html.match(
      /href="(mailto:[^"]+)"[^>]*>Reply to inquiry/,
    );
    expect(link).toBeTruthy();
    const draft = new URL(link[1]);
    expect(decodeURIComponent(draft.pathname)).toBe(email);
    expect([...draft.searchParams]).toEqual([
      ["subject", `Re: ${fields.subject}`],
    ]);
  });

  it.each([
    ["https://www.artigiani.design", env, "info@artigiani.design"],
    [
      "https://artigiani.pages.dev",
      { ...env, EMAIL_TO: "info@artigiani.design" },
      "info@artigiani.design",
    ],
    [
      "https://development.artigiani.pages.dev",
      { ...env, EMAIL_FROM: "Artigiani <notifications@resend.dev>" },
      env.EMAIL_TO,
    ],
  ] as const)(
    "uses the expected sender and recipient on %s",
    async (origin, bindings, recipient) => {
      const response = await submit(fields, {}, bindings, origin);
      expect(response.status).toBe(200);
      expect(JSON.parse(String(provider.mock.calls[0][1]?.body))).toMatchObject(
        {
          from: bindings.EMAIL_FROM,
          to: [recipient],
        },
      );
    },
  );

  it("sends immediately after verification and waits for provider acceptance", async () => {
    vi.useFakeTimers();
    try {
      const acceptance = Promise.withResolvers<Response>();
      provider.mockReturnValueOnce(acceptance.promise);
      const completed = vi.fn();
      const pending = Promise.resolve(submit()).then(completed);
      await vi.advanceTimersByTimeAsync(0);
      expect(provider).toHaveBeenCalledTimes(1);
      expect(completed).not.toHaveBeenCalled();
      acceptance.resolve(Response.json({ id: "accepted" }));
      await pending;
      expect(completed).toHaveBeenCalledWith(
        expect.objectContaining({ status: 200 }),
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it("reuses the provider idempotency key on an unchanged retry", async () => {
    await submit();
    await submit();
    const keys = provider.mock.calls.map(([, options]) =>
      new Headers(options?.headers).get("Idempotency-Key"),
    );
    expect(keys).toEqual([
      `inquiry/${fields.submissionId}`,
      `inquiry/${fields.submissionId}`,
    ]);
  });

  it.each([
    { email: "not-an-email" },
    { email: "user@example" },
    { email: "visitor@-example.com" },
    { email: "two..dots@example.com" },
    { phone: "phone123456" },
    { phone: "12345" },
    { phone: "1234567890123456" },
    { subject: "   " },
    { description: "  \n " },
    { email: "name,second@example.com" },
    { email: "name;second@example.com" },
    { name: " " },
    { subject: "Injected\r\nBcc: bad@example.com" },
    { subject: "a".repeat(201) },
    { description: "a".repeat(10001) },
    { submissionId: "invalid" },
    { website: "https://spam.example" },
    { phone: 1234 },
  ])("rejects invalid fields before contacting Resend: %j", async (invalid) => {
    expect((await submit({ ...fields, ...invalid })).status).toBe(400);
    expect(provider).not.toHaveBeenCalled();
  });

  it("accepts formatted international numbers and multiline inquiries", async () => {
    const response = await submit({
      ...fields,
      phone: "+39 (0445) 123-456",
      description: "Line one\nLine two",
    });
    expect(response.status).toBe(200);
  });

  it("rejects cross-origin submissions", async () => {
    expect(
      (
        await submit(fields, {
          headers: {
            Origin: "https://other.example",
            "Content-Type": "application/json",
          },
        })
      ).status,
    ).toBe(403);
    expect(provider).not.toHaveBeenCalled();
  });

  it("rejects unsupported methods and content types", async () => {
    expect(
      (await submit(fields, { method: "GET", body: undefined })).status,
    ).toBe(405);
    expect(
      (
        await submit(fields, {
          headers: {
            Origin: "https://artigiani.design",
            "Content-Type": "text/plain",
          },
        })
      ).status,
    ).toBe(415);
  });

  it("rejects malformed JSON and oversized bodies", async () => {
    expect((await submit(fields, { body: "{" })).status).toBe(400);
    expect(
      (await submit({ ...fields, description: "a".repeat(33000) })).status,
    ).toBe(413);
    expect(provider).not.toHaveBeenCalled();
  });

  it("reports missing configuration", async () => {
    expect(
      (await submit(fields, {}, { ...env, RESEND_API_KEY: "" })).status,
    ).toBe(503);
    expect(provider).not.toHaveBeenCalled();
  });

  it.each([undefined, "", "x".repeat(2049)])(
    "rejects missing or oversized challenge tokens",
    async (challengeToken) => {
      expect((await submit({ ...fields, challengeToken })).status).toBe(400);
      expect(provider).not.toHaveBeenCalled();
    },
  );

  it.each(["invalid", "unavailable"] as const)(
    "does not send email when verification is %s",
    async (verification) => {
      vi.mocked(verifyInquiryChallenge).mockResolvedValueOnce(verification);
      expect((await submit()).status).toBe(
        verification === "invalid" ? 403 : 503,
      );
      expect(provider).not.toHaveBeenCalled();
    },
  );

  it("fails closed when the verification secret is missing", async () => {
    expect(
      (await submit(fields, {}, { ...env, TURNSTILE_SECRET_KEY: "" })).status,
    ).toBe(503);
    expect(provider).not.toHaveBeenCalled();
  });

  it.each([302, 403, 429, 500])(
    "does not report success for provider status %i",
    async (status) => {
      provider.mockResolvedValue(
        new Response("sensitive provider details", { status }),
      );
      const response = await submit();
      expect(response.status).toBe(502);
      expect(await response.text()).not.toContain("sensitive");
      expect(provider).toHaveBeenCalledTimes(1);
    },
  );

  it("reports network failures and malformed provider responses", async () => {
    provider.mockRejectedValueOnce(new TypeError("Network failure"));
    expect((await submit()).status).toBe(502);
    provider.mockResolvedValueOnce(Response.json({}));
    expect((await submit()).status).toBe(502);
  });

  it("sets a 10-second deadline and cancels stalled sending", async () => {
    const controller = new AbortController();
    const timeout = vi
      .spyOn(AbortSignal, "timeout")
      .mockReturnValue(controller.signal);
    provider.mockImplementation(async (_url, options) => {
      controller.abort(new DOMException("Timed out", "TimeoutError"));
      options?.signal?.throwIfAborted();
      return Response.json({ id: "never" });
    });
    expect((await submit()).status).toBe(504);
    expect(timeout).toHaveBeenCalledWith(10000);
    expect(provider).toHaveBeenCalledTimes(1);
  });
});
