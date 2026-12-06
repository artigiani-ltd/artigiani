import Image from "next/image";
import { collectionInspirations } from "../constants/collection-inspirations";
import { editorial } from "../constants/fonts";

export function CollectionIntro() {
  return (
    <section
      id="gallery"
      aria-labelledby="collection-intro-title"
      className="grid scroll-mt-24 gap-12 px-6 py-16 md:grid-cols-[minmax(0,0.69fr)_minmax(0,1fr)] md:gap-[8vw] md:pt-[11.2vw] md:pr-[4%] md:pb-[6vw] md:pl-[10.7%]"
    >
      <div data-reveal className="md:pt-[7.5vw]">
        <h2
          id="collection-intro-title"
          className={`${editorial.className} text-[clamp(4rem,9.6vw,9rem)] leading-[0.98] font-normal tracking-[-0.035em]`}
        >
          <span className="block">The</span>
          <span className="block">Collection</span>
        </h2>
        <div className="mt-6 max-w-72 space-y-4 text-sm leading-relaxed text-background/70 md:mt-7 md:max-w-[26vw] md:text-[clamp(0.6875rem,1.15vw,1rem)] md:leading-snug">
          <p>Artissimo 100 is a system of carved modules in seasoned wood.</p>
          <p>
            Four designs, each shown as a plate: the piece, its compositions,
            and the rooms it lives in.
          </p>
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-8 md:gap-y-[3.7vw]">
        {collectionInspirations.map(({ name, image, alt }) => (
          <figure key={name} data-reveal>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 768px) 23vw, calc(50vw - 32px)"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-sm font-semibold">
              {name}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
