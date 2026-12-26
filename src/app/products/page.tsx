import type { Metadata } from "next";
import Link from "next/link";
import { AtelierFooter } from "../_components/AtelierFooter";
import { ScrollReveal } from "../_components/ScrollReveal";
import { compositionFamilies } from "../constants/compositions";
import { collectionHeading } from "../constants/fonts";
import { ProductCompositions } from "./_components/ProductCompositions";
import { ProductHero } from "./_components/ProductHero";

const title = "Products | Artigiani";
const description =
  "Explore Artissimo 100 sculptural wall art: Flower, Wave, Wave Cluster, and Rain Drops compositions for residential and architectural interiors.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: {
    type: "website",
    siteName: "Artigiani",
    title,
    description,
    url: "/products",
    images: [{ url: "/images/living-room.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/living-room.webp"],
  },
};

export default function ProductsPage() {
  return (
    <div
      className={`${collectionHeading.variable} bg-foreground text-background`}
    >
      <ScrollReveal>
        <main id="main-content" className="pt-(--navbar-height)">
          <section
            aria-labelledby="products-title"
            className="px-(--page-gutter) py-12 md:pt-14 md:pb-20"
          >
            <div>
              <div className="grid gap-4 motion-safe:animate-[fade-in_700ms_ease-out_backwards] md:grid-cols-[1.15fr_1fr] md:items-end md:gap-[6.5%]">
                <div>
                  <p className="text-xs tracking-[0.08em] uppercase">
                    Products
                  </p>
                  <h1
                    id="products-title"
                    className="mt-3 font-[family-name:var(--font-editorial)] text-page-title leading-none italic"
                  >
                    Compositions
                  </h1>
                </div>
                <p className="max-w-xs text-body text-background/75 md:justify-self-end">
                  The Artissimo 100 collection includes{" "}
                  {compositionFamilies.reduce(
                    (total, family) => total + family.count,
                    0,
                  )}{" "}
                  pieces across four designs. Dimensions are shown in
                  millimeters and inches.
                </p>
              </div>
              <ProductHero
                families={compositionFamilies.map(
                  ({
                    slug,
                    name,
                    inspiration,
                    description,
                    count,
                    heroImage,
                  }) => ({
                    slug,
                    name,
                    inspiration,
                    description,
                    count,
                    heroImage,
                  }),
                )}
              />
            </div>
          </section>
          <ProductCompositions />
          <section
            aria-labelledby="commission-title"
            className="mx-(--page-gutter) grid gap-6 border-t border-background/20 py-12 md:grid-cols-[1.2fr_1fr] md:gap-[10%] md:py-16"
          >
            <h2
              id="commission-title"
              data-reveal
              className="collection-heading max-w-lg text-section-title leading-[1.05]"
            >
              Made for your space.
            </h2>
            <div data-reveal>
              <p className="max-w-lg text-body text-background/75">
                Choose a standard composition or discuss a configuration
                tailored to your architectural specifications.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex min-h-11 items-center gap-8 border-b border-[#7c5f2d] text-xs tracking-[0.12em] text-[#7c5f2d] uppercase hover:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Discuss your project <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </section>
        </main>
        <AtelierFooter />
      </ScrollReveal>
    </div>
  );
}
