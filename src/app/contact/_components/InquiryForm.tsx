"use client";

import { useRef, useState, type FormEvent } from "react";

const fieldClassName =
  "mt-2 w-full rounded-none border-b border-background/30 bg-transparent px-0 py-4 text-base text-background placeholder:text-background/55 disabled:cursor-not-allowed disabled:opacity-100";

export function InquiryForm() {
  const apiUrl = process.env.NEXT_PUBLIC_ENQUIRY_API_URL;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    error: boolean;
    message: string;
  } | null>(null);
  const submission = useRef<{ body: string; id: string } | null>(null);
  const inFlight = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!apiUrl || inFlight.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const body = JSON.stringify({
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      message: String(fields.get("message") ?? "").trim(),
      website: String(fields.get("website") ?? ""),
    });
    if (submission.current?.body !== body) {
      submission.current = { body, id: crypto.randomUUID() };
    }
    inFlight.current = true;
    setIsSubmitting(true);
    setFeedback(null);
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": submission.current.id,
        },
        body,
        signal: AbortSignal.timeout(15000),
      });
      const result: unknown = await response.json();
      if (
        !response.ok ||
        typeof result !== "object" ||
        result === null ||
        !("accepted" in result) ||
        result.accepted !== true
      ) {
        if (response.status === 409) submission.current = null;
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "We could not confirm your enquiry was sent. Please retry, or email us directly.";
        setFeedback({ error: true, message });
        return;
      }
      form.reset();
      submission.current = null;
      setFeedback({
        error: false,
        message: "Your enquiry has been submitted. We’ll be in touch.",
      });
    } catch {
      setFeedback({
        error: true,
        message:
          "We could not confirm your enquiry was sent. Please retry without changing the message, or email us directly.",
      });
    } finally {
      inFlight.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <section aria-labelledby="inquiry-title" className="lg:pt-2">
      {apiUrl && (
        <link rel="preconnect" href={apiUrl} crossOrigin="anonymous" />
      )}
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
      {!apiUrl && (
        <p
          id="inquiry-availability"
          className="mt-5 border-l border-antique-gold pl-3 text-xs leading-relaxed text-background/75"
        >
          Please email or call us directly while online enquiries are
          unavailable.
        </p>
      )}
      <form onSubmit={handleSubmit} aria-busy={isSubmitting}>
        <fieldset
          disabled={!apiUrl || isSubmitting}
          aria-describedby={!apiUrl ? "inquiry-availability" : undefined}
          className="mt-10 grid min-w-0 gap-x-7 gap-y-8 sm:grid-cols-2"
        >
          <legend className="sr-only">Send an enquiry</legend>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="inquiry-website">Website</label>
            <input
              id="inquiry-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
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
              required
              maxLength={100}
              type="text"
              autoComplete="name"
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
              required
              maxLength={254}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={fieldClassName}
            />
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="inquiry-message"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              Your project
            </label>
            <textarea
              id="inquiry-message"
              name="message"
              required
              maxLength={5000}
              rows={5}
              placeholder="A little about your space, your ideas, or the piece you have in mind…"
              className={`${fieldClassName} resize-none`}
            />
          </div>
          <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-8 bg-[#7c5f2d] px-6 text-xs tracking-[0.12em] text-foreground uppercase disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Sending…" : "Send inquiry"}{" "}
              <span aria-hidden="true">↗</span>
            </button>
            {isSubmitting && (
              <span role="status" className="text-xs text-background/65">
                Submitting your enquiry…
              </span>
            )}
          </div>
        </fieldset>
      </form>
      {feedback && (
        <p
          role={feedback.error ? "alert" : "status"}
          className="mt-5 text-sm leading-relaxed text-background/75"
        >
          {feedback.message}
        </p>
      )}
    </section>
  );
}
