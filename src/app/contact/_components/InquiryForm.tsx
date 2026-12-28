"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { InquiryChallenge } from "./InquiryChallenge";
import { italianInquiryError } from "../constants/inquiry-errors";
import {
  inquiryFieldError,
  inquiryFields,
  inquiryLimits,
  type InquiryField,
} from "../constants/inquiry-validation";

const fieldClassName =
  "mt-2 w-full rounded-none border-b border-background/30 bg-transparent px-0 py-4 text-base text-background placeholder:text-background/55 disabled:cursor-not-allowed disabled:opacity-100";

export function InquiryForm({
  it,
  artworks,
}: {
  it: boolean;
  artworks: { name: string; slug: string }[];
}) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>(
    {},
  );
  function fieldProps(field: InquiryField) {
    return {
      id: `inquiry-${field}`,
      name: field,
      maxLength: inquiryLimits[field],
      "aria-invalid": !!errors[field],
      "aria-describedby": errors[field] ? `inquiry-${field}-error` : undefined,
      onChange(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
        if (!errors[field]) return;
        const error = inquiryFieldError(field, event.currentTarget.value);
        setErrors((previous) => ({ ...previous, [field]: error }));
      },
    };
  }
  function fieldError(field: InquiryField) {
    const error = errors[field];
    return error ? (
      <p id={`inquiry-${field}-error`} className="mt-2 text-sm text-background">
        {it ? italianInquiryError(error) : error}
      </p>
    ) : null;
  }
  const [challengeToken, setChallengeToken] = useState("");
  const [challengeAttempt, setChallengeAttempt] = useState(0);
  const attempt = useRef<{ fingerprint: string; id: string } | null>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const artwork = new URLSearchParams(window.location.search).get("artwork");
    const name = artworks.find((item) => item.slug === artwork)?.name;
    if (name && subjectRef.current && !subjectRef.current.value)
      subjectRef.current.value = "Artissimo 100 – " + name;
  }, [artworks]);
  const sending = useRef(false);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const nextErrors: Partial<Record<InquiryField, string>> = {};
    for (const field of inquiryFields) {
      const error = inquiryFieldError(field, fields[field]);
      if (error) nextErrors[field] = error;
    }
    setErrors(nextErrors);
    const firstError = inquiryFields.find((field) => nextErrors[field]);
    if (firstError) {
      setMessage("");
      setStatus("idle");
      form.querySelector<HTMLElement>(`#inquiry-${firstError}`)?.focus();
      return;
    }
    if (!challengeToken) {
      setStatus("error");
      setMessage(
        it
          ? "Completa la verifica prima di inviare la richiesta."
          : "Please complete the verification before sending your inquiry.",
      );
      return;
    }
    // Challenge tokens change on retry; the email idempotency key follows only the inquiry fields.
    delete fields["cf-turnstile-response"];
    const fingerprint = JSON.stringify(fields);
    if (attempt.current?.fingerprint !== fingerprint) {
      attempt.current = { fingerprint, id: crypto.randomUUID() };
    }
    sending.current = true;
    setStatus("sending");
    setMessage(
      it ? "Invio della richiesta in corso…" : "Sending your inquiry…",
    );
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
            ? it
              ? italianInquiryError(result.error)
              : result.error
            : it
              ? "Invio non riuscito. Riprova."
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
          it
            ? "Non è stato possibile confermare la ricezione. Riprova."
            : "We could not confirm your inquiry was accepted. Please try again.",
        );
      }
      setStatus("success");
      setMessage(
        it
          ? "Grazie, abbiamo ricevuto la tua richiesta. Ti ricontatteremo."
          : "Thank you. Your inquiry has been accepted. We’ll be in touch.",
      );
      form.reset();
      attempt.current = null;
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.name === "Error"
          ? error.message
          : it
            ? "Non è stato possibile confermare la ricezione. Riprova con gli stessi dati."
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
      <p className="mb-5 text-xs tracking-[0.18em] uppercase">
        {it ? "Per il tuo spazio" : "For your space"}
      </p>
      <h2
        id="inquiry-title"
        className="collection-heading text-section-title leading-none"
      >
        {it ? "Parliamone" : "Start a conversation"}
      </h2>
      <p className="mt-5 max-w-md text-body text-background/75">
        {it
          ? "Raccontaci il tuo progetto o chiedici informazioni su un’opera della collezione."
          : "Tell us about your project, or ask us about a piece from the collection."}
      </p>
      <form
        method="post"
        action="/api/inquiry"
        onSubmit={submitInquiry}
        noValidate
        className="mt-10"
        aria-busy={status === "sending"}
      >
        <fieldset
          disabled={status === "sending"}
          className="grid min-w-0 gap-x-7 gap-y-8 sm:grid-cols-2"
        >
          <legend className="sr-only">
            {it ? "Richiesta di informazioni sul progetto" : "Project inquiry"}
          </legend>
          <div hidden aria-hidden="true">
            <label htmlFor="inquiry-website">
              {it ? "Sito web" : "Website"}
            </label>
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
              {it ? "Il tuo nome" : "Your name"}
            </label>
            <input
              {...fieldProps("name")}
              type="text"
              autoComplete="name"
              required
              placeholder={it ? "Nome e cognome" : "Full name"}
              className={fieldClassName}
            />
            {fieldError("name")}
          </div>
          <div>
            <label
              htmlFor="inquiry-email"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              {it ? "Indirizzo email" : "Email address"}
            </label>
            <input
              {...fieldProps("email")}
              type="email"
              autoComplete="email"
              required
              placeholder={it ? "nome@esempio.it" : "you@example.com"}
              className={fieldClassName}
            />
            {fieldError("email")}
          </div>
          <div>
            <label
              htmlFor="inquiry-phone"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              {it ? "Numero di telefono" : "Phone number"}
            </label>
            <input
              {...fieldProps("phone")}
              type="tel"
              autoComplete="tel"
              placeholder={
                it
                  ? "Includi il prefisso internazionale"
                  : "Include country code"
              }
              required
              className={fieldClassName}
            />
            {fieldError("phone")}
          </div>
          <div>
            <label
              htmlFor="inquiry-subject"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              {it ? "Oggetto" : "Subject"}
            </label>
            <input
              {...fieldProps("subject")}

              ref={subjectRef}

              type="text"
              placeholder={
                it
                  ? "Di cosa vorresti parlare?"
                  : "What would you like to discuss?"
              }
              required
              className={fieldClassName}
            />
            {fieldError("subject")}
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="inquiry-description"
              className="text-[0.625rem] tracking-[0.16em] uppercase"
            >
              {it ? "Descrizione" : "Description"}
            </label>
            <textarea
              {...fieldProps("description")}
              rows={5}
              required
              placeholder={
                it
                  ? "Descrivi il tuo spazio, le tue idee o l’opera che hai in mente…"
                  : "A little about your space, your ideas, or the piece you have in mind…"
              }
              className={`${fieldClassName} resize-none`}
            />
            {fieldError("description")}
          </div>
          <InquiryChallenge
            it={it}
            onTokenChange={setChallengeToken}
            attempt={challengeAttempt}
          />
          <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
            <button
              type="submit"
              disabled={!challengeToken}
              className="inline-flex min-h-12 items-center justify-center gap-8 bg-[#7c5f2d] px-6 text-xs tracking-[0.12em] text-foreground uppercase disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "sending"
                ? it
                  ? "Invio…"
                  : "Sending…"
                : it
                  ? "Invia richiesta"
                  : "Send inquiry"}{" "}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </fieldset>
        <p
          role={status === "error" ? "alert" : "status"}
          aria-live={status === "error" ? "assertive" : "polite"}
          className="mt-5 text-body text-background/75"
        >
          {message}
        </p>
      </form>
    </section>
  );
}
