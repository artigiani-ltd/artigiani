"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { pagePath, type PageKey } from "@/app/constants/routes";

type LanguageSwitcherProps = {
  it: boolean;
  page: PageKey;
};

const languages = [
  { code: "en", name: "English" },
  { code: "it", name: "Italiano" },
] as const;

export function LanguageSwitcher({ it, page }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !container.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <div
      ref={container}
      className="relative z-10 font-sans text-xs font-semibold tracking-wide text-foreground"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-label={it ? "Italiano" : "English"}
        onClick={() => setOpen(!open)}
        className="group inline-flex min-h-11 items-center gap-2 leading-none transition-colors duration-150 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
      >
        <Flag it={it} />
        {it ? "IT" : "EN"}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="size-3 fill-none stroke-current stroke-[1.5] group-aria-expanded:rotate-180"
        >
          <path d="m2 4 4 4 4-4" />
        </svg>
      </button>

      <div
        hidden={!open}
        className="absolute top-full right-0 mt-2.5 min-w-36 border border-gold/30 bg-background shadow-lg"
      >
        {languages.map(({ code, name }) => {
          const italian = code === "it";
          const current = italian === it;
          return (
            <Link
              key={code}
              href={pagePath(page, italian)}
              hrefLang={code}
              lang={code}
              aria-current={current ? "page" : undefined}
              onClick={() => {
                setOpen(false);
                if (current) trigger.current?.focus();
              }}
              className="flex min-h-11 items-center gap-3 px-4 no-underline hover:bg-surface hover:text-gold aria-[current=page]:text-gold focus-visible:outline-2 focus-visible:-outline-offset-2"
            >
              <Flag it={italian} />
              {name}
              {current && (
                <span aria-hidden="true" className="ml-auto">
                  ✓
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function Flag({ it }: { it: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 40"
      className="h-3 w-4.5 overflow-hidden rounded-[1px] bg-white"
    >
      {!it ? (
        <>
          <path fill="#012169" d="M0 0h60v40H0z" />
          <path stroke="white" strokeWidth="8" d="M0 0l60 40M0 40 60 0" />
          <path
            fill="#c8102e"
            d="M0 0l30 20h-5L0 3.33zM60 40 30 20h5L60 36.67zM0 40l30-20h5L5 40zM60 0 30 20h-5L55 0z"
          />
          <path stroke="white" strokeWidth="13" d="M30 0v40M0 20h60" />
          <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
        </>
      ) : (
        <>
          <path fill="#009246" d="M0 0h20v40H0z" />
          <path fill="#ce2b37" d="M40 0h20v40H40z" />
        </>
      )}
    </svg>
  );
}
