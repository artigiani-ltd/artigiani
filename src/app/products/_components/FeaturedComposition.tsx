import { LoadingImage } from "@/components/images/LoadingImage";
import type { compositionFamilies } from "../../constants/compositions";
import { featuredDesigns } from "../constants/featured-designs";

type CompositionFamily = (typeof compositionFamilies)[number];
type CompositionView =
  (typeof featuredDesigns)[CompositionFamily["slug"]]["views"][number];

const wideImageSizes =
  "(min-width: 1467px) 620px, (min-width: 768px) calc(43.65vw - 20px), (min-width: 640px) calc(50vw - 44px), calc(100vw - 48px)";
const smallImageSizes =
  "(min-width: 1467px) 290px, (min-width: 768px) calc(21.825vw - 30px), (min-width: 640px) calc(25vw - 42px), calc(50vw - 38px)";

function InstallationView({
  view: { image, caption, position, detail },
  wide = false,
}: {
  view: CompositionView;
  wide?: boolean;
}) {
  return (
    <figure className={wide ? "col-span-2" : undefined}>
      <div
        className={`relative overflow-hidden ${wide ? "aspect-[2/1] sm:aspect-[5/2]" : "aspect-square"}`}
      >
        <LoadingImage
          src={image}
          alt=""
          fill
          sizes={wide ? wideImageSizes : smallImageSizes}
          className={detail ? "scale-150 object-cover" : "object-cover"}
          style={{ objectPosition: position, transformOrigin: position }}
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function FeaturedComposition({ family }: { family: CompositionFamily }) {
  const { piece, artwork, views, inspirationAlt, description, finish } =
    featuredDesigns[family.slug];
  const title = `${family.name} No. ${piece.number}`;
  const emailSubject = encodeURIComponent(`Artissimo 100 — ${title} inquiry`);

  return (
    <>
      <header className="text-center">
        <h3
          id={`${family.slug}-title`}
          className="font-[family-name:var(--font-editorial)] text-[clamp(3rem,5.5vw,5.5rem)] leading-none italic"
        >
          {family.slug === "flower"
            ? "Flower\u00a0Design"
            : `${family.name} Design`}
        </h3>
        <p className="mt-3 text-center font-[family-name:var(--font-editorial)] text-xl text-[#705427] italic md:text-2xl">
          {family.inspiration}
        </p>
        <p className="mx-auto mt-4 max-w-md text-center text-base leading-relaxed md:text-lg">
          {family.description} The design family includes {family.count} modular
          compositions.
        </p>
      </header>

      <div className="relative mt-8 aspect-[2/1] sm:aspect-[2.6/1] md:mt-10">
        <LoadingImage
          src={family.heroImage}
          alt={inspirationAlt}
          fill
          sizes="(min-width: 1440px) 1280px, 88vw"
          className="object-cover"
        />
      </div>

      <div className="mt-14 md:mt-24">
        <header className="grid gap-4 border-t border-[#705427]/25 pt-5 min-[480px]:grid-cols-[1fr_1.6fr] min-[480px]:items-end min-[480px]:gap-x-6 md:gap-x-8 md:pt-7">
          <div>
            <p className="text-left text-xs tracking-[0.22em] text-[#705427] uppercase">
              Featured composition
            </p>
            <h4 className="mt-2 font-[family-name:var(--font-editorial)] text-[clamp(2.25rem,3.8vw,3.75rem)] leading-none italic">
              {title}
            </h4>
          </div>
          <p className="max-w-md text-left text-base leading-relaxed min-[480px]:justify-self-end md:text-lg">
            {description}
          </p>
        </header>

        <div className="mt-6 grid items-start gap-7 sm:grid-cols-2 sm:gap-10 md:mt-8 [&_figcaption]:mt-2 [&_figcaption]:text-left [&_figcaption]:font-[family-name:var(--font-editorial)] [&_figcaption]:text-base [&_figcaption]:leading-snug [&_figcaption]:text-[#705427]">
          <figure>
            <div className="relative aspect-square bg-background/5">
              <LoadingImage
                src={artwork}
                alt={`${title} carved in wood`}
                fill
                sizes={wideImageSizes}
                className="object-contain"
              />
            </div>
          </figure>
          <div className="grid grid-cols-2 gap-7 sm:gap-10">
            <InstallationView view={views[0]} wide />
            <figure>
              <div className="relative aspect-square bg-white">
                <LoadingImage
                  src={piece.image}
                  alt={`${title} composition drawing`}
                  fill
                  sizes={smallImageSizes}
                  className="object-contain p-[10%] mix-blend-multiply"
                />
              </div>
              <figcaption>The composition drawing</figcaption>
            </figure>
            <InstallationView view={views[1]} />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-[#705427]/25 pt-5 md:mt-10 md:gap-x-12">
          <dl className="flex flex-wrap gap-x-8 gap-y-4 text-sm md:gap-x-12">
            <div>
              <dt className="mb-1 text-xs tracking-[0.16em] uppercase">Size</dt>
              <dd>
                {piece.millimeters} mm · {piece.inches} in
              </dd>
            </div>
            {finish && (
              <div>
                <dt className="mb-1 text-xs tracking-[0.16em] uppercase">
                  Finish
                </dt>
                <dd>{finish}</dd>
              </div>
            )}
            <div>
              <dt className="mb-1 text-xs tracking-[0.16em] uppercase">
                Price
              </dt>
              <dd>On request</dd>
            </div>
          </dl>
          <a
            href={`mailto:info@artigiani.design?subject=${emailSubject}`}
            aria-label={`Inquire about ${title}`}
            className="inline-flex min-h-11 items-center bg-[#302116] px-6 text-center text-xs font-semibold tracking-[0.12em] text-foreground uppercase hover:bg-[#705427] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Inquire about this piece
          </a>
        </div>
      </div>
    </>
  );
}
