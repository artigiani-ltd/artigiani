import Image from "next/image";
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
      <div className="grid gap-16 md:gap-24">
        {deliveredProducts.map(({ name, photos }) => (
          <section key={name} aria-label={name}>
            <div className="grid gap-5 md:grid-flow-col md:grid-cols-[minmax(0,2fr)_minmax(0,1.25fr)] md:grid-rows-2 md:gap-6">
              {photos.map(({ src, view, caption, portrait }) => (
                <figure
                  key={view}
                  className={
                    portrait
                      ? "mx-auto flex w-5/6 flex-col md:row-span-2 md:w-full"
                      : undefined
                  }
                >
                  <div
                    className={`relative overflow-hidden bg-surface ${portrait ? "aspect-[2/3] md:aspect-auto md:flex-1" : "aspect-[2/1]"}`}
                  >
                    <Image
                      src={src}
                      alt={`${name} design, ${view}`}
                      fill
                      sizes={
                        portrait
                          ? "(min-width: 768px) 35vw, calc(83.33vw - 40px)"
                          : "(min-width: 768px) 56vw, calc(100vw - 48px)"
                      }
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="collection-heading mt-2 text-lg leading-snug text-background/80 italic md:text-xl">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
