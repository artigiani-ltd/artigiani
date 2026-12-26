"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { PageKey } from "@/app/constants/routes";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { NavbarLink } from "./types/navbar";
import { useActiveNavigation } from "./useActiveNavigation";

type MobileNavbarProps = {
  it: boolean;
  page: PageKey;
  brand: string;
  links: readonly NavbarLink[];
};

export function MobileNavbar({ page, it, brand, links }: MobileNavbarProps) {
  const navigationRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isActive, handleNavigation } = useActiveNavigation();

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");

    function closeOnDesktop() {
      if (desktop.matches) setIsMenuOpen(false);
    }

    function handleKeyboard(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key !== "Tab") return;
      const controls =
        navigationRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      const first = controls?.[0];
      const last = controls?.[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", handleKeyboard);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [isMenuOpen]);

  return (
    <nav
      ref={navigationRef}
      className="relative md:hidden"
      aria-label={it ? "Navigazione mobile" : "Mobile navigation"}
    >
      <div className="flex min-h-(--navbar-height) items-center justify-between px-5">
        <Link
          className="font-brand text-[30px] leading-none text-foreground no-underline transition-colors duration-150 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4"
          href={it ? "/it" : "/"}
          aria-label={it ? `Pagina iniziale di ${brand}` : `${brand} home`}
          onClick={() => setIsMenuOpen(false)}
        >
          {brand}
        </Link>
        <div className="mr-3 ml-auto flex">
          <LanguageSwitcher it={it} page={page} />
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center text-foreground transition-colors duration-150 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2"
          aria-label={
            it
              ? isMenuOpen
                ? "Chiudi menu"
                : "Apri menu"
              : isMenuOpen
                ? "Close menu"
                : "Open menu"
          }
          aria-controls="mobile-menu-links"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5 fill-none stroke-current stroke-[1.5]"
          >
            <path
              d={
                isMenuOpen ? "M5 5l14 14M19 5L5 19" : "M5 7h14M5 12h14M5 17h14"
              }
            />
          </svg>
        </button>
      </div>
      <ul
        id="mobile-menu-links"
        inert={!isMenuOpen}
        className={`absolute inset-x-0 top-full m-0 flex h-[calc(100dvh-var(--navbar-height))] list-none flex-col gap-6 overflow-y-auto bg-background px-5 pt-11 pb-12 transition-opacity duration-[260ms] ease-[cubic-bezier(0,0,0.58,1)] motion-reduce:transition-none ${isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        {links.map(({ label, href }) => {
          const active = isActive(href);
          return (
            <li key={`${label}-${href}`}>
              <Link
                aria-current={
                  active
                    ? href.includes("#")
                      ? "location"
                      : "page"
                    : undefined
                }
                className="inline-flex min-h-12 items-center font-serif text-[clamp(2rem,9vw,2.75rem)] leading-none text-foreground uppercase no-underline transition-colors duration-150 hover:text-gold aria-[current=page]:text-gold aria-[current=location]:text-gold focus-visible:outline-2 focus-visible:outline-offset-4"
                href={href}
                prefetch={isMenuOpen ? null : false}
                onClick={() => {
                  handleNavigation(href);
                  setIsMenuOpen(false);
                }}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
