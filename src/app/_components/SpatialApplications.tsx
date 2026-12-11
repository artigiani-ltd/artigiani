import { LoadingImage } from "@/components/images/LoadingImage";
import { deliveredProducts } from "../constants/delivered-products";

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
        {deliveredProducts.map(({ name, photos }) => {
          const { overall, closeUp, side } = photos;

          return (
            <section key={name} aria-label={name}>
              <div className="grid grid-cols-2 gap-5 md:gap-8">
                {[overall, closeUp, side].map((photo, index) => {
                  const isLead = index === 0;
                  // Account for the source width hidden by object-cover when selecting resolution.
                  const widthScale = Math.max(
                    1,
                    photo.src.width /
                      photo.src.height /
                      (isLead ? 16 / 9 : 4 / 5),
                  );
                  const sizes = isLead
                    ? `(min-width: 768px) calc(min(92vw, 1152px) * ${widthScale}), calc((100vw - 48px) * ${widthScale})`
                    : `(min-width: 768px) calc(min(46vw - 16px, 560px) * ${widthScale}), calc((50vw - 34px) * ${widthScale})`;

                  return (
                    <figure
                      key={photo.view}
                      className={isLead ? "col-span-full" : undefined}
                    >
                      <div
                        className={`relative overflow-hidden bg-surface ${isLead ? "aspect-video" : "aspect-[4/5]"}`}
                      >
                        <LoadingImage
                          src={photo.src}
                          alt={`${name} design, ${photo.view}`}
                          fill
                          sizes={sizes}
                          className={
                            name === "Squares" && photo === closeUp
                              ? "object-cover object-left"
                              : "object-cover"
                          }
                        />
                      </div>
                      <figcaption className="collection-heading mt-2 text-lg leading-snug text-background/80 italic md:text-xl">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
