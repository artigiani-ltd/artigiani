import { LoadingImage } from "@/components/images/LoadingImage";
import { compositionFamilies } from "../../constants/compositions";

export function ProductDesignShowcase() {
  return (
    <nav
      id="product-designs"
      aria-labelledby="product-designs-title"
      className="scroll-mt-(--navbar-height) bg-background px-6 py-12 text-foreground md:px-[5%] md:py-16"
    >
      <h2
        id="product-designs-title"
        className="collection-heading mb-8 text-section-title leading-none md:mb-10"
      >
        The four designs
      </h2>
      <ul className="grid gap-x-4 gap-y-7 min-[360px]:grid-cols-2 md:grid-cols-4 md:gap-x-6">
        {compositionFamilies.map((family) => (
          <li key={family.slug} className="min-w-0">
            <a
              href={`#${family.slug}`}
              className="group block border-b border-gold/40 pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-foreground/10">
                <LoadingImage
                  src={family.showcaseImage}
                  alt=""
                  fill
                  sizes="(min-width: 768px) calc(22.5vw - 18px), (min-width: 360px) calc(50vw - 32px), calc(100vw - 48px)"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-2">
                <span className="collection-heading text-[clamp(1.25rem,2.7vw,2.5rem)] leading-tight tracking-normal group-hover:text-gold">
                  {family.name}
                </span>
                <span aria-hidden="true" className="text-gold">
                  ↓
                </span>
              </div>
              <p className="mt-1 font-[family-name:var(--font-editorial)] text-base leading-snug text-foreground/75 italic">
                {family.inspiration}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
