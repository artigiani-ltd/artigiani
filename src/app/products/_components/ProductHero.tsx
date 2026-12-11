"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { compositionFamilies } from "../../constants/compositions";

type HeroFamily = Pick<
  (typeof compositionFamilies)[number],
  "slug" | "name" | "inspiration" | "count" | "heroImage"
>;

export function ProductHero({ families }: { families: HeroFamily[] }) {
  const [activeSlug, setActiveSlug] = useState<HeroFamily["slug"]>("flower");
  const lastPointerPosition = useRef<{ x: number; y: number } | null>(null);

  return (
    <div
      id="product-designs"
      className="mt-9 grid scroll-mt-[calc(var(--navbar-height)+1.5rem)] gap-6 md:mt-16 md:grid-cols-[1.15fr_1fr] md:items-start md:gap-[6.5%]"
    >
      <div>
        {families.map((family, index) => {
          const isActive = family.slug === activeSlug;
          const panelId = `product-hero-${family.slug}`;
          const designName =
            family.slug === "rain-drops" ? "Raindrops" : family.name;

          return (
            <div key={family.slug}>
              <h2>
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onPointerMove={({ pointerType, clientX, clientY }) => {
                    if (
                      pointerType === "mouse" &&
                      window.matchMedia("(min-width: 48rem)").matches
                    ) {
                      // Expanding a row can move another button under the stationary pointer.
                      const previous = lastPointerPosition.current;
                      if (previous?.x === clientX && previous.y === clientY)
                        return;

                      lastPointerPosition.current = { x: clientX, y: clientY };
                      setActiveSlug(family.slug);
                    }
                  }}
                  onClick={() => setActiveSlug(family.slug)}
                  className="flex min-h-16 w-full cursor-pointer items-baseline gap-3 py-4 text-left hover:text-[#7c5f2d] focus-visible:outline-2 focus-visible:outline-offset-4 md:min-h-[clamp(4rem,8.5vw,7.5rem)] md:gap-5 md:py-5"
                >
                  <span aria-hidden="true" className="text-xs tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-[family-name:var(--font-editorial)] text-[clamp(1.5rem,2.8vw,2.75rem)] leading-none italic">
                    {designName} Design
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-[clamp(1.25rem,2.55vw,2.25rem)] min-w-3 flex-1 self-start border-b border-background/15"
                  />
                </button>
              </h2>

              <div
                id={panelId}
                inert={!isActive}
                data-active={isActive}
                className="grid grid-rows-[0fr] opacity-0 data-[active=true]:grid-rows-[1fr] data-[active=true]:opacity-100 motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300"
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="text-left font-[family-name:var(--font-editorial)] text-lg leading-tight text-background/75 italic">
                    {family.inspiration}
                  </p>
                  <p className="mt-3 max-w-md text-left text-sm leading-relaxed text-background/75">
                    Explore selected pieces from this family of {family.count}{" "}
                    modular compositions.
                  </p>
                  <a
                    href={`#${family.slug}`}
                    className="mt-4 mb-3 inline-flex min-h-11 items-center bg-background px-4 text-[0.625rem] font-semibold tracking-[0.08em] text-foreground uppercase hover:bg-[#7c5f2d] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground md:mb-5"
                  >
                    View {designName} compositions
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative aspect-[7/8] overflow-hidden bg-linen">
        {families.map((family, index) => (
          <Image
            key={family.slug}
            src={family.heroImage}
            alt=""
            fill
            preload={index === 0}
            data-active={family.slug === activeSlug}
            sizes="(min-width: 768px) 38vw, calc(100vw - 48px)"
            className="object-cover opacity-0 data-[active=true]:opacity-100 motion-safe:transition-opacity motion-safe:duration-300"
          />
        ))}
      </div>
    </div>
  );
}
