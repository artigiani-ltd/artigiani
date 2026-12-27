import { pagePath } from "@/app/constants/routes";
export function getNavigation(it: boolean) {
  const leftLinks = [
    { label: "Home", href: pagePath("home", it) },
    { label: it ? "Chi siamo" : "About", href: pagePath("about", it) },
    {
      label: it ? "Progetti" : "Gallery",
      href: pagePath("home", it) + "#gallery",
    },
  ];
  const rightLinks = [
    { label: it ? "Collezione" : "Products", href: pagePath("products", it) },
    { label: it ? "Contatti" : "Contact", href: pagePath("contact", it) },
  ];
  return {
    leftLinks,
    rightLinks,
    navigationLinks: [...leftLinks, ...rightLinks],
  };
}
