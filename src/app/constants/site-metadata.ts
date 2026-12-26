import type { Metadata } from "next";
import { siteUrl } from "./site-url";
import { isIndexable } from "./indexing";
import { routes, pagePath, type PageKey } from "./routes";
import { getCompositionFamilies } from "./compositions";
import { getDesigns } from "./designs";
import { featuredDesigns } from "../products/constants/featured-designs";
import { getDesignDetails } from "../designs/constants/design-details";

export const siteMetadata: Metadata = {
  applicationName: "Artigiani",
  metadataBase: siteUrl,
  robots: {
    index: isIndexable,
    follow: isIndexable,
    ...(isIndexable && { googleBot: { "max-image-preview": "large" } }),
  },
};
export function absolute(path: string) {
  return new URL(path, siteUrl).href;
}

export function pageInfo(key: PageKey, it: boolean) {
  const living = "/images/living-room.webp";
  switch (key) {
    case "home":
      return {
        name: "Artigiani",
        title: it
          ? "Sculture e rilievi da parete in legno su misura"
          : "Bespoke wooden wall sculptures and reliefs",
        description: it
          ? "Scopri Artissimo 100, una collezione di pannelli scultorei in legno ispirati alla natura per interni su misura di abitazioni e strutture ricettive."
          : "Explore Artissimo 100, a collection of sculptural wood panels inspired by nature for bespoke residential and hospitality interiors.",
        images: [living, "/images/artwork-scene-1.png"],
      };
    case "contact":
      return {
        name: it ? "Contatti" : "Contact",
        title: it
          ? "Contatta lo studio di Valdagno, in Italia"
          : "Contact the studio in Valdagno, Italy",
        description: it
          ? "Parla con Artigiani a Valdagno, in provincia di Vicenza, delle misure, delle finiture o di una scultura da parete in legno su misura."
          : "Discuss dimensions, finishes or a bespoke wooden wall sculpture with Artigiani in Valdagno, Vicenza, Italy.",
        images: ["/images/about-us-wave-design.jpg"],
      };
    case "about":
      return {
        name: "Janan Khammo",
        title: it
          ? "Janan Khammo, dall’architettura alla scultura in legno"
          : "Janan Khammo, from architecture to wood sculpture",
        description: it
          ? "Scopri il percorso dell’architetto Janan Khammo, dalla progettazione d’interni in Medio Oriente alla creazione di rilievi contemporanei in legno da parete."
          : "Discover architect Janan Khammo’s journey from designing interiors in the Middle East to composing contemporary wooden wall reliefs.",
        images: ["/images/about-us-janan-wide.jpg"],
      };
    case "products":
      return {
        name: it ? "Collezione" : "Collection",
        title: it
          ? "Pannelli scultorei in legno Artissimo 100"
          : "Artissimo 100 sculptural wood panels",
        description: it
          ? "Confronta Flower, Wave, Wave Cluster e Rain Drops della collezione Artissimo 100. Esplora le fotografie delle installazioni, i disegni e le dimensioni."
          : "Compare Flower, Wave, Wave Cluster and Rain Drops in the Artissimo 100 collection. Explore installation photographs, drawings and dimensions.",
        images: Object.values(featuredDesigns).map((d) => d.artwork.src),
      };
  }
  const family = getCompositionFamilies(it).find((f) => f.slug === key);
  if (family) {
    const { artwork, views } = featuredDesigns[family.slug];
    return {
      name: family.name,
      title:
        family.name +
        (it
          ? " – Sculture modulari da parete in legno"
          : " – Modular wooden wall sculptures"),
      description:
        family.description +
        (it
          ? " Scopri le " + family.count + " composizioni " + family.name + "."
          : " Explore " + family.count + " " + family.name + " compositions."),
      images: [artwork.src, ...views.map((v) => v.image.src)],
    };
  }
  const design = getDesigns(it).find((d) => d.slug === key)!;
  const detail = getDesignDetails(it)[design.slug];
  return {
    name: detail.pageTitle,
    title:
      (it ? "Opere da parete in legno | " : "Wooden wall art | ") +
      detail.pageTitle,
    description: detail.summary,
    images: [
      design.image.src,
      detail.conceptImage.src,
      ...detail.views.map((v) => v.image.src),
    ],
  };
}
export function pageMetadata(key: PageKey, it: boolean): Metadata {
  const info = pageInfo(key, it);
  const title = info.title + " | Artigiani";
  const description = info.description;
  const url = absolute(pagePath(key, it));
  const images = [absolute(info.images[0])];
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: absolute(routes[key].en),
        it: absolute(routes[key].it),
        "x-default": absolute(routes[key].en),
      },
    },
    openGraph: {
      type: "website",
      siteName: "Artigiani",
      locale: it ? "it_IT" : "en_GB",
      url,
      images,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
