export async function verifyInquiryChallenge(
  request: Request,
  token: string,
  secret: string,
): Promise<"verified" | "invalid" | "unavailable"> {
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        redirect: "manual",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(5_000),
        body: JSON.stringify({
          secret,
          response: token,
          remoteip: request.headers.get("CF-Connecting-IP") ?? undefined,
        }),
      },
    );
    if (!response.ok) return "unavailable";
    const result: unknown = await response.json();
    if (
      !result ||
      typeof result !== "object" ||
      !("success" in result) ||
      result.success !== true ||
      !("hostname" in result) ||
      result.hostname !== new URL(request.url).hostname ||
      !("action" in result) ||
      result.action !== "inquiry"
    ) {
      return "invalid";
    }
    return "verified";
  } catch {
    return "unavailable";
  }
}
