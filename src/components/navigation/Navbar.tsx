import Link from "next/link";
import { pagePath, type PageKey } from "@/app/constants/routes";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavLinks } from "./NavLinks";
import { MobileNavbar } from "./MobileNavbar";
import { getNavigation } from "./constants/navigation";

export function Navbar({ it, page }: { it: boolean; page: PageKey }) {
  const { leftLinks, rightLinks, navigationLinks } = getNavigation(it);
  return (
    <header className="fixed inset-x-0 top-0 z-50 min-h-(--navbar-height) border-b border-gold/30 bg-background/95 backdrop-blur-md">
      <nav
        className="hidden min-h-(--navbar-height) grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-8.5 md:grid"
        aria-label={it ? "Navigazione principale" : "Main navigation"}
      >
        <Link
          className="font-brand col-start-2 row-start-1 whitespace-nowrap text-[28px] leading-none text-foreground no-underline transition-colors duration-150 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4"
          href={pagePath("home", it)}
          aria-label={it ? "Pagina iniziale di Artigiani" : "Artigiani home"}
        >
          Artigiani
        </Link>
        <NavLinks links={leftLinks} className="col-start-1 row-start-1" />
        <div className="col-start-3 row-start-1 flex items-center justify-end gap-4 lg:gap-7.5">
          <NavLinks links={rightLinks} />
          <LanguageSwitcher it={it} page={page} />
        </div>
      </nav>

      <MobileNavbar
        brand="Artigiani"
        it={it}
        links={navigationLinks}
        page={page}
      />
    </header>
  );
}
