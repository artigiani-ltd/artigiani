"use client";

import { LoadingImage } from "@/components/images/LoadingImage";
import { useEffect, useRef, useState } from "react";
import type { compositionFamilies } from "../../constants/compositions";

type HeroFamily = Pick<
  (typeof compositionFamilies)[number],
  "slug" | "name" | "inspiration" | "description" | "count" | "heroImage"
>;

export function ProductHero({
  it,
  families,
}: {
  it: boolean;
  families: HeroFamily[];
}) {
  const [activeSlug, setActiveSlug] = useState<HeroFamily["slug"]>("flower");
  const activeIndex = families.findIndex(({ slug }) => slug === activeSlug);
  const lastPointerPosition = useRef<{ x: number; y: number } | null>(null);
  const raindropsPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = raindropsPanelRef.current;
    if (activeSlug !== "rain-drops" || !panel) return;

    let cancelled = false;
    const frame = requestAnimationFrame(async () => {
      await Promise.allSettled(
        panel.getAnimations().map(({ finished }) => finished),
      );
      if (cancelled) return;

      const scrollDistance =
        panel.getBoundingClientRect().bottom + 24 - window.innerHeight;
      if (scrollDistance <= 0) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );
      window.scrollBy({
        top: scrollDistance,
        behavior: reducedMotion.matches ? "instant" : "smooth",
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [activeSlug]);

  return (
    <div
      id="product-designs"
      onPointerLeave={() => {
        lastPointerPosition.current = null;
      }}
      className="mt-9 grid scroll-mt-[calc(var(--navbar-height)+1.5rem)] gap-6 motion-safe:animate-[fade-in_900ms_ease-out_120ms_backwards] md:mt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:items-end md:gap-x-[6.5%]"
    >
      <div>
        {families.map((family, index) => {
          const isActive = family.slug === activeSlug;
          const panelId = `product-hero-${family.slug}`;
          const designName =
            family.slug === "rain-drops" ? "Raindrops" : family.name;

          return (
            <div key={family.slug} className="group/family">
              <h2
                data-active={isActive}
                className="md:group-not-last/family:data-[active=false]:min-h-[clamp(3.5rem,5vw,5.5rem)]"
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onPointerMove={({ pointerType, clientX, clientY }) => {
                    if (
                      pointerType === "mouse" &&
                      window.matchMedia("(min-width: 48rem)").matches
                    ) {
                      const previous = lastPointerPosition.current;
                      lastPointerPosition.current = { x: clientX, y: clientY };

                      if (previous) {
                        const deltaX = clientX - previous.x;
                        const deltaY = clientY - previous.y;
                        if (deltaX === 0 && deltaY === 0) return;

                        // Expanding a row can move a heading under the pointer from the opposite direction.
                        if (
                          Math.abs(deltaY) > Math.abs(deltaX) &&
                          (index - activeIndex) * deltaY < 0
                        ) {
                          return;
                        }
                      }

                      setActiveSlug(family.slug);
                    }
                  }}
                  onClick={() => setActiveSlug(family.slug)}
                  className="flex min-h-14 w-full cursor-pointer items-baseline gap-3 py-3 text-left hover:text-[#7c5f2d] focus-visible:outline-2 focus-visible:outline-offset-4 aria-expanded:min-h-11 aria-expanded:pb-2 md:gap-5 md:group-last/family:aria-[expanded=false]:min-h-0 md:group-last/family:aria-[expanded=false]:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="w-3.5 shrink-0 text-xs tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-(family-name:--font-editorial) text-[clamp(1.5rem,2.8vw,2.75rem)] leading-none italic">
                    {it ? `Serie ${family.name}` : `${designName} Design`}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-[clamp(1.25rem,2.55vw,2.25rem)] min-w-3 flex-1 self-start border-b border-background/15"
                  />
                </button>
              </h2>

              <div
                id={panelId}
                ref={
                  family.slug === "rain-drops" ? raindropsPanelRef : undefined
                }
                inert={!isActive}
                data-active={isActive}
                className="grid grid-rows-[0fr] opacity-0 data-[active=true]:grid-rows-[1fr] data-[active=true]:opacity-100 motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300"
              >
                <div className="min-h-0 overflow-hidden pl-6.5 text-[#634632] md:pl-8.5">
                  <p className="mt-1.5 text-left font-(family-name:--font-editorial) text-lg leading-tight italic">
                    {family.inspiration}
                  </p>
                  <p className="mt-3 max-w-md text-body">
                    {family.description}{" "}
                    {it ? "La serie comprende" : "The design family includes"}{" "}
                    {family.count}{" "}
                    {it ? "composizioni modulari." : "modular compositions."}
                  </p>
                  <a
                    href={`#${family.slug}`}
                    className="mt-4 mb-3 inline-flex min-h-11 items-center bg-background px-4 text-[0.625rem] font-semibold tracking-[0.08em] text-foreground uppercase hover:bg-[#7c5f2d] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground md:mb-5 md:group-last/family:mb-0"
                  >
                    {it
                      ? `Scopri le composizioni ${family.name}`
                      : `View ${designName} compositions`}
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative aspect-square w-full md:w-[min(100%,clamp(24rem,34vw,40rem))] md:max-w-[max(24rem,calc(100svh-18rem))] md:justify-self-end">
        {families.map((family, index) => (
          <LoadingImage
            key={family.slug}
            src={family.heroImage}
            alt=""
            fill
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "low"}
            data-active={family.slug === activeSlug}
            sizes="(min-width: 1883px) 640px, (min-width: 1130px) 34vw, (min-width: 768px) min(46vw, 384px), calc(100vw - 48px)"
            className="object-cover opacity-0 data-[active=true]:opacity-100 motion-safe:transition-opacity motion-safe:duration-300"
          />
        ))}
      </div>
    </div>
  );
}
