import { Navbar } from "@/components/navigation/Navbar";
import { pagePath, type PageKey } from "../constants/routes";
import { absolute, pageInfo } from "../constants/site-metadata";
import { compositionFamilies } from "../constants/compositions";

export function PageFrame({
  it,
  page,
  children,
}: {
  it: boolean;
  page: PageKey;
  children: React.ReactNode;
}) {
  const url = absolute(pagePath(page, it));
  const { name, description, images } = pageInfo(page, it);
  const family = compositionFamilies.find((f) => f.slug === page);
  const crumbs: PageKey[] =
    page === "home" ? [] : family ? ["home", "products", page] : ["home", page];
  const organization = absolute("/#organization");
  const graph = [
    ...(page === "home"
      ? [
          {
            "@type": "Organization",
            "@id": organization,
            name: "Artigiani",
            url: absolute("/"),
            email: "info@artigiani.design",
            telephone: "+393924697875",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Piazza Roma 4",
              addressLocality: "Valdagno",
              addressRegion: "Vicenza",
              postalCode: "36078",
              addressCountry: "IT",
            },
          },
          {
            "@type": "WebSite",
            "@id": absolute("/#website"),
            name: "Artigiani",
            url: absolute("/"),
            inLanguage: ["en", "it"],
            publisher: { "@id": organization },
          },
        ]
      : []),
    ...(crumbs.length
      ? [
          {
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((key, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: pageInfo(key, it).name,
              item: absolute(pagePath(key, it)),
            })),
          },
        ]
      : []),
    {
      "@type": page === "products" ? "CollectionPage" : "WebPage",
      name,
      url,
      description,
      inLanguage: it ? "it" : "en",
      isPartOf: { "@id": absolute("/#website") },
      primaryImageOfPage: {
        "@type": "ImageObject",
        contentUrl: absolute(images[0]),
      },
      ...(family
        ? {
            mainEntity: {
              "@type": "VisualArtwork",
              name: "Artissimo 100 – " + name,
              description,
              url,
              image: absolute(images[0]),
              artMedium: it ? "Legno" : "Wood",
              artform: it ? "Rilievo" : "Relief",
              creator: {
                "@type": "Person",
                name: "Janan Khammo",
                url: absolute(pagePath("about", it)),
              },
            },
          }
        : {}),
      ...(page === "products"
        ? {
            hasPart: compositionFamilies.map((f) => ({
              "@type": "WebPage",
              url: absolute(pagePath(f.slug, it)),
              name: f.name,
            })),
          }
        : {}),
    },
  ];
  return (
    <>
      <Navbar page={page} it={it} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
