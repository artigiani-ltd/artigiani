import { LoadingImage } from "@/components/images/LoadingImage";
import Link from "next/link";
import { getCollectionInspirations } from "../constants/collection-inspirations";
import { collectionHeading, editorial } from "../constants/fonts";

export function CollectionIntro({ it }: { it: boolean }) {
  return (
    <section
      aria-labelledby="collection-intro-title"
      className="px-(--page-gutter) py-16 text-background md:py-[8.6vw]"
    >
      <div className="relative mx-auto grid max-w-296 items-center gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:gap-[clamp(2.5rem,7vw,8rem)]">
        {/* Aim slightly above center while keeping the heading below the navbar on short screens. */}
        <span
          id="gallery"
          aria-hidden="true"
          className="absolute top-[min(50%,calc(var(--eye-line)-var(--navbar-height)-1.5rem))] scroll-mt-(--eye-line) [--eye-line:calc(46dvh+0.54*var(--navbar-height))]"
        />
        <div data-reveal className="text-center md:text-left">
          <h2
            id="collection-intro-title"
            className={`${editorial.className} text-[clamp(3.25rem,7.5vw,7rem)] leading-[0.98] font-normal tracking-[-0.035em]`}
          >
            <span className="block">{it ? "La" : "The"}</span>
            <span className="block">{it ? "collezione" : "Collection"}</span>
          </h2>
          <div className="mx-auto mt-6 max-w-72 space-y-4 text-body md:mx-0 md:mt-7 md:max-w-[26vw]">
            <p className="text-center md:text-left">
              {it
                ? "Artissimo 100 è un sistema di moduli scolpiti in legno stagionato. A ciascuno dei quattro motivi è dedicata una tavola che presenta l’opera, le sue composizioni e gli ambienti che la accolgono."
                : "Artissimo 100 is a system of carved modules in seasoned wood. Four designs, each shown as a plate: the piece, its compositions, and the rooms it lives in."}
            </p>
          </div>
          <Link
            href={it ? "/it/collezione" : "/products"}
            className="mt-6 inline-flex min-h-11 items-center justify-center border border-background px-5 text-[10px] tracking-widest transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
          >
            {it ? "Esplora tutta la collezione" : "VIEW ALL COLLECTION"}
          </Link>
        </div>
        <div className="grid w-[85%] min-w-0 grid-cols-2 gap-x-4 gap-y-8 justify-self-center md:w-full md:gap-y-[3.7vw]">
          {getCollectionInspirations(it).map(({ name, image, alt }) => (
            <figure key={name} data-reveal>
              <div className="relative aspect-square overflow-hidden">
                <LoadingImage
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 1380px) 278px, (min-width: 768px) calc(21.7vw - 8px), calc(42.5vw - 29px)"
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
      </div>
    </section>
  );
}
