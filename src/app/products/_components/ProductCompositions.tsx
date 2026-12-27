import { getCompositionFamilies } from "../../constants/compositions";
import { CompositionFrieze } from "./CompositionFrieze";
import { FeaturedComposition } from "./FeaturedComposition";
import { CompositionGrid } from "./CompositionGrid";

export function ProductCompositions({ it }: { it: boolean }) {
  return (
    <section
      id="compositions"
      aria-labelledby="compositions-title"
      className="scroll-mt-(--navbar-height) px-(--page-gutter) pt-12 pb-12 md:pt-16 md:pb-16"
    >
      <CompositionFrieze it={it} />
      <div className="-mx-(--page-gutter) divide-y divide-[#705427]/20">
        {getCompositionFamilies(it).map((family) => (
          <section
            key={family.slug}
            id={family.slug}
            aria-labelledby={`${family.slug}-title`}
            className="scroll-mt-(--navbar-height) px-(--page-gutter) py-12 focus-visible:-outline-offset-4 focus-visible:outline-2 md:py-20"
            tabIndex={-1}
          >
            <div className="mx-auto max-w-7xl">
              <FeaturedComposition it={it} family={family} />
              <CompositionGrid it={it} family={family} />
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
