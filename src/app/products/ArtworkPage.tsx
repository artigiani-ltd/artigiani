import Link from "next/link";
import { LoadingImage } from "@/components/images/LoadingImage";
import { getCompositionFamilies } from "../constants/compositions";
import { getDesigns } from "../constants/designs";
import { pagePath } from "../constants/routes";
import { collectionHeading } from "../constants/fonts";
import { AtelierFooter } from "../_components/AtelierFooter";
import { CatalogueLink } from "../_components/CatalogueLink";
import { CompositionGrid } from "./_components/CompositionGrid";
import { getFeaturedDesigns } from "./constants/featured-designs";

type ArtworkSlug = ReturnType<typeof getCompositionFamilies>[number]["slug"];
const rooms = {
  flower: "master-bedroom",
  wave: "living-room",
  "wave-cluster": "hotel-reception",
  "rain-drops": "living-room",
} as const;
const linkStyle =
  "inline-flex items-center min-h-11 underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4";

export function ArtworkPage({ slug, it }: { slug: ArtworkSlug; it: boolean }) {
  const families = getCompositionFamilies(it);
  const family = families.find((f) => f.slug === slug)!;
  const { artwork, description, views } = getFeaturedDesigns(it)[slug];
  const room = getDesigns(it).find((d) => d.slug === rooms[slug])!;
  return (
    <div
      className={collectionHeading.variable + " bg-foreground text-background"}
    >
      <main
        id="main-content"
        className="mx-auto max-w-[100rem] px-(--page-gutter) pt-(--navbar-height) pb-16"
      >
        <Link
          href={pagePath("products", it) + "#" + slug}
          className={linkStyle + " mt-6 text-xs uppercase"}
        >
          ← {it ? "Collezione" : "Collection"} Artissimo 100
        </Link>
        <article>
          <header className="grid items-center gap-8 py-8 md:grid-cols-2 md:gap-16 md:py-14">
            <div>
              <h1 className="collection-heading text-page-title leading-none">
                {family.name}
              </h1>
              <p className="mt-4 font-[family-name:var(--font-editorial)] text-2xl text-[#705427] italic">
                {family.inspiration}
              </p>
              <p className="mt-6 max-w-lg text-body">{family.description}</p>
              <p className="mt-4 max-w-lg text-body">{description}</p>
              <a
                href="#pieces"
                className={linkStyle + " mt-5 text-xs uppercase"}
              >
                {it ? "Composizioni e misure" : "Compositions and dimensions"} ↓
              </a>
            </div>
            <LoadingImage
              src={artwork}
              preload
              alt={
                it
                  ? "Rilievo in legno " + family.name
                  : family.name + " sculptural wood relief"
              }
              sizes="(min-width: 768px) 43vw, 88vw"
              className="aspect-square w-full object-contain"
            />
          </header>
          <div className="grid gap-6 sm:grid-cols-3">
            {views.map((view) => (
              <figure key={view.caption}>
                <LoadingImage
                  src={view.image}
                  alt={view.caption}
                  sizes="(min-width:640px) 29vw, 88vw"
                  className="aspect-[4/3] w-full object-contain"
                />
                <figcaption className="mt-2 text-sm text-[#705427]">
                  {view.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <div id="pieces" className="scroll-mt-(--navbar-height)">
            <CompositionGrid it={it} family={family} heading="h2" />
          </div>
          <section className="mt-14 border-y border-background/25 py-9">
            <h2 className="collection-heading text-4xl">
              {it ? "Un’installazione su misura" : "A bespoke installation"}
            </h2>
            <p className="mt-4 max-w-xl text-body">
              {it
                ? "Inviaci le misure della parete o i disegni architettonici per valutare insieme la disposizione dei moduli, la scelta del legno e le finiture della serie " +
                  family.name +
                  "."
                : "Share your wall dimensions or architectural drawings to discuss module placement, wood selection and finishes for " +
                  family.name +
                  "."}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8 text-xs uppercase">
              <Link
                href={pagePath("contact", it) + "?artwork=" + slug}
                className={linkStyle}
              >
                {it ? "Richiedi informazioni su" : "Inquire about"}{" "}
                {family.name} ↗
              </Link>
              <CatalogueLink
                it={it}
                page={family.cataloguePage}
                label={it ? "Catalogo" : "Catalogue"}
                className={linkStyle}
              >
                {it ? "Catalogo" : "Catalogue"} (PDF)
              </CatalogueLink>
              <Link href={pagePath(room.slug, it)} className={linkStyle}>
                {it ? "Progetto di interni" : "Interior project"} · {room.title}
              </Link>
            </div>
          </section>
        </article>
        <nav
          aria-label={it ? "Opere correlate" : "Related artwork"}
          className="mt-8 flex flex-wrap gap-x-8 text-xl"
        >
          {families
            .filter((f) => f.slug !== slug)
            .map((f) => (
              <Link
                className={linkStyle}
                key={f.slug}
                href={pagePath(f.slug, it)}
              >
                {f.name} →
              </Link>
            ))}
        </nav>
      </main>
      <AtelierFooter it={it} />
    </div>
  );
}
