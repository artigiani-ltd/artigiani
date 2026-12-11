import { LoadingImage } from "@/components/images/LoadingImage";
import Link from "next/link";
import { collectionInspirations } from "../constants/collection-inspirations";
import { collectionHeading, editorial } from "../constants/fonts";

export function CollectionIntro() {
  return (
    <section
      id="gallery"
      aria-labelledby="collection-intro-title"
      className="grid scroll-mt-24 gap-12 px-6 py-16 text-background md:grid-cols-[minmax(0,0.69fr)_minmax(0,1fr)] md:gap-[8vw] md:pt-[11.2vw] md:pr-[4%] md:pb-[6vw] md:pl-[10.7%]"
    >
      <div data-reveal className="md:pt-[7.5vw]">
        <h2
          id="collection-intro-title"
          className={`${editorial.className} text-[clamp(3.25rem,7.5vw,7rem)] leading-[0.98] font-normal tracking-[-0.035em]`}
        >
          <span className="block">The</span>
          <span className="block">Collection</span>
        </h2>
        <div className="mt-6 max-w-72 space-y-4 text-xs leading-relaxed md:mt-7 md:max-w-[26vw] md:text-[clamp(0.6875rem,1vw,0.875rem)] md:leading-snug">
          <p>Artissimo 100 is a system of carved modules in seasoned wood.</p>
          <p>
            Four designs, each shown as a plate: the piece, its compositions,
            and the rooms it lives in.
          </p>
        </div>
        <Link
          href="/products"
          className="mt-6 inline-flex min-h-11 items-center justify-center border border-background px-5 text-[10px] tracking-widest transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
        >
          VIEW ALL COLLECTION
        </Link>
      </div>
      <div className="grid w-[85%] min-w-0 grid-cols-2 gap-x-4 gap-y-8 md:w-[80%] md:gap-y-[3.7vw]">
        {collectionInspirations.map(({ name, image, alt }) => (
          <figure key={name} data-reveal>
            <div className="relative aspect-square overflow-hidden">
              <LoadingImage
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 768px) calc(18.3vw - 8px), calc(42.5vw - 29px)"
                className="object-cover"
              />
            </div>
            <figcaption
              className={`${collectionHeading.className} mt-3 text-base italic md:text-[clamp(1.125rem,1.8vw,1.375rem)]`}
            >
              {name}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
