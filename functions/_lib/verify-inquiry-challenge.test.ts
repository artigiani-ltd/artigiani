import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { verifyInquiryChallenge } from "./verify-inquiry-challenge";

describe("inquiry challenge verification", () => {
  const provider = vi.fn<typeof fetch>();
  const request = new Request("https://artigiani.pages.dev/api/inquiry", {
    headers: { "CF-Connecting-IP": "192.0.2.1" },
  });
  beforeEach(() => {
    vi.stubGlobal("fetch", provider);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    provider.mockReset();
  });

  it("validates the token with Cloudflare and accepts the matching host and action", async () => {
    provider.mockResolvedValueOnce(
      Response.json({
        success: true,
        hostname: "artigiani.pages.dev",
        action: "inquiry",
      }),
    );
    expect(await verifyInquiryChallenge(request, "token", "secret")).toBe(
      "verified",
    );
    const [url, options] = provider.mock.calls[0];
    expect(url).toBe(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    );
    expect(JSON.parse(String(options?.body))).toEqual({
      secret: "secret",
      response: "token",
      remoteip: "192.0.2.1",
    });
    expect(options?.signal).toBeInstanceOf(AbortSignal);
    expect(options?.redirect).toBe("manual");
  });

  it.each([
    { success: false, "error-codes": ["timeout-or-duplicate"] },
    { success: true, hostname: "other.example", action: "inquiry" },
    { success: true, hostname: "artigiani.pages.dev", action: "login" },
    { success: true },
    null,
  ])("rejects invalid, replayed, or mismatched results: %j", async (result) => {
    provider.mockResolvedValueOnce(Response.json(result));
    expect(await verifyInquiryChallenge(request, "token", "secret")).toBe(
      "invalid",
    );
  });

  it("fails closed on provider errors, malformed JSON, and network failures", async () => {
    provider.mockResolvedValueOnce(Response.redirect("https://example.com"));
    expect(await verifyInquiryChallenge(request, "token", "secret")).toBe(
      "unavailable",
    );
    provider.mockResolvedValueOnce(
      new Response("Unavailable", { status: 503 }),
    );
    expect(await verifyInquiryChallenge(request, "token", "secret")).toBe(
      "unavailable",
    );
    provider.mockResolvedValueOnce(new Response("{"));
    expect(await verifyInquiryChallenge(request, "token", "secret")).toBe(
      "unavailable",
    );
    provider.mockRejectedValueOnce(new DOMException("Timeout", "TimeoutError"));
    expect(await verifyInquiryChallenge(request, "token", "secret")).toBe(
      "unavailable",
    );
  });
});
