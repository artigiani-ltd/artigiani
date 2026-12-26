"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

interface Turnstile {
  render: (
    container: HTMLElement,
    options: {
      language: string;
      sitekey: string;
      action: string;
      theme: "dark";
      size: "flexible";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  remove: (id: string) => void;
}

export function InquiryChallenge({
  it,
  onTokenChange,
  attempt,
}: {
  onTokenChange: (token: string) => void;
  it: boolean;
  attempt: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    const form = container.current?.closest("form");
    if (!form) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const turnstile = (window as Window & { turnstile?: Turnstile }).turnstile;
    if (!ready || !sitekey || !container.current || !turnstile) return;
    const id = turnstile.render(container.current, {
      language: it ? "it" : "en",
      sitekey,
      action: "inquiry",
      theme: "dark",
      size: "flexible",
      callback: (token) => {
        setFailed(false);
        onTokenChange(token);
      },
      "expired-callback": () => onTokenChange(""),
      "error-callback": () => {
        onTokenChange("");
        setFailed(true);
      },
    });
    return () => turnstile.remove(id);
  }, [it, ready, sitekey, onTokenChange, attempt]);

  return (
    <div className="min-h-[65px] min-w-0 sm:col-span-2">
      {sitekey && visible && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={() => setReady(true)}
          onError={() => setFailed(true)}
        />
      )}
      <div ref={container} />
      {(!sitekey || failed) && (
        <p role="alert" className="text-body text-background/75">
          {it
            ? "Verifica non disponibile. Ricarica la pagina oppure contattaci per email o per telefono."
            : "Verification is unavailable. Please reload the page, or email or call us directly."}
        </p>
      )}
    </div>
  );
}
