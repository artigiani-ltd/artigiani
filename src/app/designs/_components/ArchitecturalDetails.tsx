import { ArtworkImage } from "../../_components/ArtworkImage";
import type { ArchitecturalView } from "../constants/design-details";

type ArchitecturalDetailsProps = {
  it: boolean;
  views: readonly ArchitecturalView[];
  description: string;
};

export function ArchitecturalDetails({
  it,
  views,
  description,
}: ArchitecturalDetailsProps) {
  return (
    <section aria-labelledby="details-title" className="mt-14 md:mt-[8vw]">
      <div
        data-reveal
        className="mb-8 grid gap-5 border-b border-foreground/30 pb-7 md:grid-cols-[1.55fr_1fr] md:items-center md:gap-[6%] md:mb-[7.5vw] md:pb-[3.5vw]"
      >
        <h2
          id="details-title"
          className="collection-heading text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.1]"
        >
          {it ? "Dettagli architettonici" : "Architectural Details"}
          <br />
          {it ? "e prospettive" : "& Perspectives"}
        </h2>
        <p className="max-w-sm text-body md:max-w-none">{description}</p>
      </div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-[1fr_1.2fr_1fr] sm:gap-x-[2.6%] sm:gap-y-[3.5vw]">
        {views.map((view) => (
          <figure key={view.alt} className={view.wide ? "sm:col-span-2" : ""}>
            <ArtworkImage
              src={view.image}
              alt={view.alt}
              zoomOnHover={view.zoomOnHover}
              className={`${!view.wide ? "aspect-[0.7/1]" : "aspect-4/3"} sm:aspect-auto sm:h-[38vw] sm:max-h-176 ${view.position ?? ""}`}
              sizes={
                view.wide
                  ? "(min-width: 768px) 57vw, (min-width: 640px) 60vw, calc(100vw - 48px)"
                  : "(min-width: 640px) 29vw, calc(100vw - 48px)"
              }
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
