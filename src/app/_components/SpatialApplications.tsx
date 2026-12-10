import Image from "next/image";
import { deliveredProducts } from "../constants/delivered-products";

const photoLayouts = {
  wide: {
    figure: "col-span-2",
    aspect: "aspect-[2/1]",
    sizes: "(min-width: 768px) min(92vw, 960px), calc(100vw - 48px)",
  },
  paired: {
    figure: "[&>figcaption]:text-left [&>figcaption]:text-balance",
    aspect: "aspect-[4/5]",
    sizes: "(min-width: 768px) min(46vw - 12px, 468px), calc(50vw - 30px)",
  },
  landscape: {
    figure: "",
    aspect: "aspect-[2/1]",
    sizes: "(min-width: 768px) min(56.62vw - 15px, 695px), calc(100vw - 48px)",
  },
  tall: {
    figure: "mx-auto flex w-5/6 flex-col md:row-span-2 md:w-full",
    aspect: "aspect-[2/3] md:aspect-auto md:flex-1",
    sizes: "(min-width: 768px) min(35.39vw - 9px, 434px), calc(83.33vw - 40px)",
  },
};

export function SpatialApplications() {
  return (
    <section
      aria-labelledby="places-title"
      className="px-6 pt-10 pb-24 md:px-[4%] md:pt-14 md:pb-[20vw]"
    >
      <div className="mb-8 grid gap-3 md:mb-12 md:grid-cols-2 md:gap-[3vw]">
        <h2
          id="places-title"
          data-reveal
          className="collection-heading text-section-title leading-none"
        >
          Delivered
          <br className="hidden md:block" /> Products
        </h2>
        <p
          data-reveal
          className="max-w-lg self-end text-body leading-relaxed md:justify-self-end"
        >
          See three Artissimo designs installed in interiors, with close-ups of
          the carved surfaces and side views that show their depth.
        </p>
      </div>
      <div className="mx-auto grid max-w-6xl gap-16 md:gap-24">
        {deliveredProducts.map(({ name, featured, photos }) => {
          const { overall, closeUp, side } = photos;
          const { wide, paired, landscape, tall } = photoLayouts;
          const views = featured
            ? ([
                [overall, wide],
                [
                  closeUp,
                  {
                    ...paired,
                    // Covering a 4:5 frame with the 3802×1802 photo takes 2.64× its width.
                    sizes:
                      "(min-width: 768px) calc(min(46vw - 12px, 468px) * 2.64), calc((50vw - 30px) * 2.64)",
                  },
                ],
                [side, paired],
              ] as const)
            : ([
                [closeUp, landscape],
                [overall, landscape],
                [side, tall],
              ] as const);

          return (
            <section key={name} aria-label={name}>
              <div
                className={
                  featured
                    ? "mx-auto grid max-w-[960px] grid-cols-2 gap-x-3 gap-y-5 md:gap-6"
                    : "grid gap-5 md:grid-flow-col md:grid-cols-[minmax(0,2fr)_minmax(0,1.25fr)] md:grid-rows-2 md:gap-6"
                }
              >
                {views.map(([photo, layout]) => (
                  <figure key={photo.view} className={layout.figure}>
                    <div
                      className={`relative overflow-hidden bg-surface ${layout.aspect}`}
                    >
                      <Image
                        src={photo.src}
                        alt={`${name} design, ${photo.view}`}
                        fill
                        sizes={layout.sizes}
                        className={
                          featured && photo === closeUp
                            ? "object-cover object-left"
                            : "object-cover"
                        }
                      />
                    </div>
                    <figcaption className="collection-heading mt-2 text-lg leading-snug text-background/80 italic md:text-xl">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
