"use client";

import { useRef, useState, type FormEvent } from "react";
import { InquiryChallenge } from "./InquiryChallenge";

const fieldClassName =
  "mt-2 w-full rounded-none border-b border-background/30 bg-transparent px-0 py-4 text-base text-background placeholder:text-background/55 disabled:cursor-not-allowed disabled:opacity-100";

export function InquiryForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [challengeToken, setChallengeToken] = useState("");
  const [challengeAttempt, setChallengeAttempt] = useState(0);
  const attempt = useRef<{ fingerprint: string; id: string } | null>(null);
  const sending = useRef(false);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    if (!challengeToken) {
      setStatus("error");
      setMessage(
        "Please complete the verification before sending your inquiry.",
      );
      return;
    }
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    // Challenge tokens change on retry; the email idempotency key follows only the inquiry fields.
    delete fields["cf-turnstile-response"];
    const fingerprint = JSON.stringify(fields);
    if (attempt.current?.fingerprint !== fingerprint) {
      attempt.current = { fingerprint, id: crypto.randomUUID() };
    }
    sending.current = true;
    setStatus("sending");
    setMessage("Sending your inquiry…");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          submissionId: attempt.current.id,
          challengeToken,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      const result: unknown = await response.json();
      if (!response.ok) {
        const error =
          result &&
          typeof result === "object" &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Your inquiry could not be submitted. Please try again.";
        throw new Error(error);
      }
      if (
        !result ||
        typeof result !== "object" ||
        !("messageId" in result) ||
        typeof result.messageId !== "string" ||
        !result.messageId
      ) {
        throw new Error(
          "We could not confirm your inquiry was accepted. Please try again.",
        );
      }
      setStatus("success");
      setMessage(
        "Thank you. Your inquiry has been accepted. We’ll be in touch.",
      );
      form.reset();
      attempt.current = null;
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.name === "Error"
          ? error.message
          : "We could not confirm your inquiry was accepted. Please retry with the same details.",
      );
    } finally {
      sending.current = false;
      setChallengeToken("");
      setChallengeAttempt((value) => value + 1);
    }
  }

  return (
    <section aria-labelledby="inquiry-title" className="lg:pt-2">
      <p className="mb-5 text-xs tracking-[0.18em] uppercase">For your space</p>
      <h2
        id="inquiry-title"
        className="collection-heading text-section-title leading-none"
      >
        Start a conversation
      </h2>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-background/75">
        Tell us about your project, or ask us about a piece from the collection.
      </p>
      <form
        onSubmit={submitInquiry}
        className="mt-10"
        aria-busy={status === "sending"}
      >
        <fieldset
          disabled={status === "sending"}
          className="grid min-w-0 gap-x-7 gap-y-8 sm:grid-cols-2"
        >
          <legend className="sr-only">Project inquiry</legend>
          <div hidden aria-hidden="true">
            <label htmlFor="inquiry-website">Website</label>
            <input
              id="inquiry-website"
              name="website"
              type="text"
              autoComplete="off"
              tabIndex={-1}
            />
          </div>
          <div>
            <label
              htmlFor="inquiry-name"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              Your name
            </label>
            <input
              id="inquiry-name"
              name="name"
              maxLength={120}
              type="text"
              autoComplete="name"
              required
              placeholder="Full name"
              className={fieldClassName}
            />
          </div>
          <div>
            <label
              htmlFor="inquiry-email"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              Email address
            </label>
            <input
              id="inquiry-email"
              name="email"
              maxLength={254}
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className={fieldClassName}
            />
          </div>
          <div>
            <label
              htmlFor="inquiry-phone"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              Phone number
            </label>
            <input
              id="inquiry-phone"
              name="phone"
              maxLength={50}
              type="tel"
              autoComplete="tel"
              placeholder="Include country code"
              required
              className={fieldClassName}
            />
          </div>
          <div>
            <label
              htmlFor="inquiry-subject"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              Subject
            </label>
            <input
              id="inquiry-subject"
              name="subject"
              maxLength={200}
              type="text"
              placeholder="What would you like to discuss?"
              required
              className={fieldClassName}
            />
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="inquiry-description"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              Description
            </label>
            <textarea
              id="inquiry-description"
              name="description"
              maxLength={10000}
              rows={5}
              required
              placeholder="A little about your space, your ideas, or the piece you have in mind…"
              className={`${fieldClassName} resize-none`}
            />
          </div>
          <InquiryChallenge
            onTokenChange={setChallengeToken}
            attempt={challengeAttempt}
          />
          <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
            <button
              type="submit"
              disabled={!challengeToken}
              className="inline-flex min-h-12 items-center justify-center gap-8 bg-[#7c5f2d] px-6 text-xs tracking-[0.12em] text-foreground uppercase disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "sending" ? "Sending…" : "Send inquiry"}{" "}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </fieldset>
        <p
          role={status === "error" ? "alert" : "status"}
          aria-live={status === "error" ? "assertive" : "polite"}
          className="mt-5 text-sm leading-relaxed text-background/75"
        >
          {message}
        </p>
      </form>
    </section>
  );
}
