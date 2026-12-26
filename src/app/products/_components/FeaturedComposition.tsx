import Link from "next/link";
import { pagePath } from "../../constants/routes";
import { LoadingImage } from "@/components/images/LoadingImage";
import type { compositionFamilies } from "../../constants/compositions";
import {
  getFeaturedDesigns,
  type featuredDesigns,
} from "../constants/featured-designs";

type CompositionFamily = (typeof compositionFamilies)[number];
type CompositionView =
  (typeof featuredDesigns)[CompositionFamily["slug"]]["views"][number];

const wideImageSizes =
  "(min-width: 1467px) 620px, (min-width: 768px) calc(43.65vw - 20px), (min-width: 640px) calc(50vw - 44px), calc(100vw - 48px)";
const smallImageSizes =
  "(min-width: 1467px) 290px, (min-width: 768px) calc(21.825vw - 30px), (min-width: 640px) calc(25vw - 42px), calc(50vw - 38px)";

function InstallationView({
  view: { image, caption, position, scale },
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
          alt={caption}
          fill
          sizes={wide ? wideImageSizes : smallImageSizes}
          className="object-cover"
          style={{ objectPosition: position, transformOrigin: position, scale }}
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function FeaturedComposition({
  it,
  family,
}: {
  it: boolean;
  family: CompositionFamily;
}) {
  const { artwork, artworkCaption, views, inspirationAlt, description } =
    getFeaturedDesigns(it)[family.slug];

  return (
    <>
      <header className="text-center">
        <h3
          id={`${family.slug}-title`}
          className="font-[family-name:var(--font-editorial)] text-[clamp(3rem,5.5vw,5.5rem)] leading-none italic"
        >
          {it
            ? `Serie ${family.name}`
            : family.slug === "flower"
              ? "Flower\u00a0Design"
              : `${family.name} Design`}
        </h3>
        <p className="mt-3 text-center font-[family-name:var(--font-editorial)] text-xl text-[#705427] italic md:text-2xl">
          {family.inspiration}
        </p>
        <p className="mx-auto mt-4 max-w-md text-center text-body">
          {family.description}{" "}
          {it ? "La serie comprende" : "The design family includes"}{" "}
          {family.count}{" "}
          {it ? "composizioni modulari." : "modular compositions."}
        </p>
        <Link
          href={pagePath(family.slug, it)}
          className="mt-3 inline-flex min-h-11 items-center text-xs uppercase underline underline-offset-4"
        >
          {it ? "Scopri" : "Explore"} {family.name} ↗
        </Link>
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
        <header className="grid gap-4 border-t border-[#705427]/25 pt-5 min-[480px]:grid-cols-[auto_1fr] min-[480px]:items-end min-[480px]:gap-x-6 md:gap-x-8 md:pt-7">
          <h4>
            <span className="block text-xs tracking-[0.16em] text-[#705427] uppercase">
              {it ? "Galleria" : "Design Gallery"}
            </span>
            <span className="mt-2 block font-[family-name:var(--font-editorial)] text-[clamp(2rem,3.3vw,2.75rem)] leading-none italic">
              {family.name}
            </span>
          </h4>
          <p className="max-w-md text-body min-[480px]:justify-self-end">
            {description}
          </p>
        </header>

        <div className="mt-6 grid items-start gap-7 sm:grid-cols-2 sm:gap-10 md:mt-8 [&_figcaption]:mt-2 [&_figcaption]:text-left [&_figcaption]:font-[family-name:var(--font-editorial)] [&_figcaption]:text-base [&_figcaption]:leading-snug [&_figcaption]:text-[#705427]">
          <figure>
            <div className="relative aspect-square bg-background/5">
              <LoadingImage
                src={artwork}
                alt={
                  it
                    ? `Rilievo in legno ${family.name}`
                    : `${family.name} relief carved in wood`
                }
                fill
                sizes={wideImageSizes}
                className="object-contain"
              />
            </div>
            {artworkCaption && <figcaption>{artworkCaption}</figcaption>}
          </figure>
          <div className="grid grid-cols-2 gap-7 sm:gap-10">
            <InstallationView view={views[0]} wide />
            <InstallationView view={views[1]} />
            <InstallationView view={views[2]} />
          </div>
        </div>
      </div>
    </>
  );
}
