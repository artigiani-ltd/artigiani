import { LoadingImage } from "@/components/images/LoadingImage";
import { deliveredProducts } from "../constants/delivered-products";

export function SpatialApplications() {
  return (
    <section
      aria-labelledby="places-title"
      className="px-(--page-gutter) pt-10 pb-24 md:pt-14 md:pb-[20vw]"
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
      <div className="grid gap-20 md:gap-32">
        {deliveredProducts.map(({ name, photos }) => {
          const { overall, closeUp, side } = photos;

          return (
            <section key={name} aria-label={name}>
              <div className="grid grid-cols-2 gap-x-10 gap-y-14 md:gap-20">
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
                    ? `(min-width: 768px) calc(87.3vw * ${widthScale}), calc((100vw - 48px) * ${widthScale})`
                    : `(min-width: 768px) calc((43.65vw - 40px) * ${widthScale}), calc((50vw - 44px) * ${widthScale})`;

                  return (
                    <figure
                      key={photo.view}
                      className={isLead ? "col-span-full" : undefined}
                    >
                      <div
                        className={`relative overflow-hidden bg-surface ${isLead ? "aspect-video" : "aspect-4/5"}`}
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
                      <figcaption className="collection-heading mt-2 text-left text-xl leading-snug text-background/80 italic md:text-2xl">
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
