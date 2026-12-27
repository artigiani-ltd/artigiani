import { ArtworkImage } from "../../_components/ArtworkImage";
import type { getCompositionFamilies } from "../../constants/compositions";
import { catalogueCompositions } from "../constants/catalogue-compositions";
import { ProductDetailButton } from "./ProductDetailButton";
export function CompositionGrid({
  family,
  it,
  heading: Heading = "h4",
}: {
  it: boolean;
  family: ReturnType<typeof getCompositionFamilies>[number];
  heading?: "h2" | "h4";
}) {
  return (
    <div className="mt-10 border-t border-[#705427]/20 md:mt-14">
      <Heading className="py-8 text-center text-xs tracking-[0.12em] text-[#705427] uppercase md:py-10">
        {it ? `Collezione ${family.name}` : `The ${family.name} collection`}
      </Heading>
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {catalogueCompositions[family.slug].map((piece) => {
          const title = `${family.name} ${piece.number}`;

          return (
            <article
              key={piece.number}
              className="relative flex min-w-0 flex-col border-b border-background/20 pb-5"
            >
              <ArtworkImage
                src={piece.image}
                alt={
                  it
                    ? `${title} — disegno di catalogo`
                    : `${title} — catalogue drawing`
                }
                className="aspect-square border border-[#7c5f2d] bg-white! [&_img]:p-[8%]"
                fit="contain"
                zoomOnHover={false}
                sizes="auto, (min-width: 1467px) 302px, (min-width: 1024px) calc(21.825vw - 18px), (min-width: 768px) calc(29.1vw - 16px), (min-width: 640px) calc(33.33vw - 27px), calc(50vw - 32px)"
              />
              <div data-reveal className="mt-4 flex-1">
                <p className="collection-heading text-left text-xl leading-tight tracking-normal wrap-break-word md:text-2xl">
                  {title}
                </p>
                <div className="mt-1 space-y-1 text-xs leading-relaxed text-background/70">
                  {piece.millimeters ? (
                    <>
                      <p className="text-left">{piece.millimeters} mm</p>
                      <p className="text-left">
                        {it ? piece.inches.replaceAll(".", ",") : piece.inches}{" "}
                        {it ? "pollici" : "in"}
                      </p>
                    </>
                  ) : (
                    <p className="text-left">
                      {it ? "Dimensioni su richiesta" : "Dimensions on request"}
                    </p>
                  )}
                  {piece.panelMillimeters && (
                    <p className="text-left">
                      {it ? "Pannello:" : "Panel:"} {piece.panelMillimeters} mm
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4">
                <ProductDetailButton
                  it={it}
                  family={{
                    slug: family.slug,
                    name: family.name,
                    inspiration: family.inspiration,
                    cataloguePage: family.cataloguePage,
                  }}
                  piece={piece}
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
