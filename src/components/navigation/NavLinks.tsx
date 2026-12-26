"use client";

import Link from "next/link";
import type { NavbarLink } from "./types/navbar";
import { useActiveNavigation } from "./useActiveNavigation";

type NavLinksProps = {
  links: readonly NavbarLink[];
  className?: string;
};

export function NavLinks({ links, className = "" }: NavLinksProps) {
  const { isActive, handleNavigation } = useActiveNavigation();

  return (
    <ul
      className={`m-0 flex list-none items-center gap-4 lg:gap-7.5 p-0 ${className}`}
    >
      {links.map(({ label, href }) => {
        const active = isActive(href);
        return (
          <li key={`${label}-${href}`}>
            <Link
              aria-current={
                active ? (href.includes("#") ? "location" : "page") : undefined
              }
              className="inline-flex min-h-11 items-center font-sans text-xs leading-none font-semibold text-foreground uppercase no-underline transition-colors duration-150 hover:text-gold aria-[current=page]:text-gold aria-[current=location]:text-gold focus-visible:outline-2 focus-visible:outline-offset-4"
              href={href}
              onClick={() => handleNavigation(href)}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
