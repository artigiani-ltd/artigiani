import { ArtworkImage } from "../../_components/ArtworkImage";
import { compositionFamilies } from "../../constants/compositions";
import { catalogueCompositions } from "../constants/catalogue-compositions";
import { CompositionFrieze } from "./CompositionFrieze";
import { FeaturedComposition } from "./FeaturedComposition";
import { ProductDetailButton } from "./ProductDetailButton";

export function ProductCompositions() {
  return (
    <section
      id="compositions"
      aria-labelledby="compositions-title"
      className="scroll-mt-(--navbar-height) px-(--page-gutter) pt-12 pb-12 md:pt-16 md:pb-16"
    >
      <CompositionFrieze />
      <div className="-mx-(--page-gutter) divide-y divide-[#705427]/20">
        {compositionFamilies.map((family) => (
          <section
            key={family.slug}
            id={family.slug}
            aria-labelledby={`${family.slug}-title`}
            className="scroll-mt-(--navbar-height) px-(--page-gutter) py-12 focus-visible:-outline-offset-4 focus-visible:outline-2 md:py-20"
            tabIndex={-1}
          >
            <div className="mx-auto max-w-7xl">
              <FeaturedComposition family={family} />
              <div className="mt-10 border-t border-[#705427]/20 pt-5 md:mt-14 md:pt-6">
                <h4 className="text-center text-xs tracking-[0.12em] text-[#705427] uppercase">
                  More from the {family.name} collection
                </h4>
                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                  {catalogueCompositions[family.slug].map((piece) => {
                    const title = `${family.name} ${piece.number}`;

                    return (
                      <article
                        key={piece.number}
                        className="relative flex min-w-0 flex-col border-b border-background/20 pb-5"
                      >
                        <ArtworkImage
                          src={piece.image}
                          alt={`${title} — catalogue drawing`}
                          className="aspect-square border border-[#7c5f2d] bg-white! [&_img]:p-[8%]"
                          fit="contain"
                          zoomOnHover={false}
                          sizes="(min-width: 1467px) 302px, (min-width: 1024px) calc(21.825vw - 18px), (min-width: 768px) calc(29.1vw - 16px), (min-width: 640px) calc(33.33vw - 27px), calc(50vw - 32px)"
                        />
                        <div data-reveal className="mt-4 flex-1">
                          <p className="collection-heading text-left text-xl leading-tight tracking-normal wrap-break-word md:text-2xl">
                            {title}
                          </p>
                          <div className="mt-1 space-y-1 text-xs leading-relaxed text-background/70">
                            {piece.millimeters ? (
                              <>
                                <p className="text-left">
                                  {piece.millimeters} mm
                                </p>
                                <p className="text-left">{piece.inches} in</p>
                              </>
                            ) : (
                              <p className="text-left">Dimensions on request</p>
                            )}
                            {piece.panelMillimeters && (
                              <p className="text-left">
                                Panel: {piece.panelMillimeters} mm
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4">
                          <ProductDetailButton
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
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
