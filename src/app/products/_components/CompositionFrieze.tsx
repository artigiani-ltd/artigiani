import { LoadingImage } from "@/components/images/LoadingImage";
import { CatalogueLink } from "../../_components/CatalogueLink";
import { compositionFamilies } from "../../constants/compositions";
import { CompositionFriezeTrack } from "./CompositionFriezeTrack";

const firstFamily = compositionFamilies[0];
const compositionCount = compositionFamilies.reduce(
  (total, family) => total + family.count,
  0,
);
const friezePieces = firstFamily.pieces.flatMap((_, index) =>
  compositionFamilies.map((family) => ({
    slug: family.slug,
    piece: family.pieces[index],
  })),
);

export function CompositionFrieze() {
  return (
    <div className="-mx-(--page-gutter) mb-10 pb-9 text-center md:mb-14 md:pb-12">
      <h2
        id="compositions-title"
        className="px-6 text-center text-sm tracking-[0.2em] text-[#705427] uppercase md:text-lg"
      >
        {compositionCount} compositions
      </h2>
      <p className="mt-3 px-6 text-center text-base leading-relaxed md:text-lg">
        <span lang="it">Ogni elemento viene selezionato e rifinito a mano</span>
        <br />
        <span className="text-background/75 italic">
          Each element is selected and finished by hand
        </span>
      </p>
      <CatalogueLink
        download
        label="Download catalogue"
        className="mt-2 inline-flex min-h-11 items-center px-3 text-[0.6875rem] tracking-[0.16em] text-[#705427] uppercase underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Download catalogue (PDF)
      </CatalogueLink>
      <CompositionFriezeTrack>
        {friezePieces.map(({ slug, piece }) => (
          <LoadingImage
            key={`${slug}-${piece.number}`}
            src={piece.image}
            alt=""
            sizes="(min-width: 1024px) max(104px, 9vw), 84px"
            className="h-24 w-full object-contain grayscale md:h-32"
          />
        ))}
      </CompositionFriezeTrack>
      <a
        href={`#${firstFamily.slug}`}
        className="inline-flex min-h-11 items-center gap-3 px-3 text-[0.6875rem] tracking-[0.16em] text-[#705427] uppercase underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Begin with 01 · {firstFamily.name} Design
        <span aria-hidden="true" className="text-base">
          ↓
        </span>
      </a>
    </div>
  );
}
