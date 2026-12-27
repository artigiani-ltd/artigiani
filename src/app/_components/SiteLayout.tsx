import { interDisplay, beauRivage, editorial } from "../constants/fonts";
import { SmoothScroll } from "./SmoothScroll";
import "lenis/dist/lenis.css";
import "../globals.css";

export function SiteLayout({
  children,
  it,
}: {
  children: React.ReactNode;
  it: boolean;
}) {
  return (
    <html
      lang={it ? "it" : "en"}
      data-scroll-behavior="smooth"
      className={`${interDisplay.variable} ${beauRivage.variable} ${editorial.variable} scroll-pt-[calc(var(--navbar-height)+1.5rem)]`}
    >
      <body>
        <SmoothScroll />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:bg-foreground focus:p-3 focus:text-background"
        >
          {it ? "Vai al contenuto" : "Skip to content"}
        </a>
        <div className="relative min-h-screen bg-background">{children}</div>
      </body>
    </html>
  );
}
