import Link from "next/link";
import { pagePath, type PageKey } from "@/app/constants/routes";

type LanguageSwitcherProps = {
  it: boolean;
  page: PageKey;
};

export function LanguageSwitcher({ it, page }: LanguageSwitcherProps) {
  return (
    <Link
      href={pagePath(page, !it)}
      hrefLang={it ? "en" : "it"}
      lang={it ? "en" : "it"}
      aria-label={it ? "English" : "Italiano"}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 font-sans text-xs leading-none font-semibold tracking-wide text-foreground no-underline transition-colors duration-150 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 60 40"
        className="h-3 w-4.5 overflow-hidden rounded-[1px] bg-white"
      >
        {it ? (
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
      {it ? "EN" : "IT"}
    </Link>
  );
}
