"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { observeScroll } from "./SmoothScroll";

type ScrollParallaxProps = {
  children: ReactNode;
  className: string;
  travel?: number;
};

export function ScrollParallax({
  children,
  className,
  travel = 0.2,
}: ScrollParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = container.current;
    const image = layer.current;
    if (!viewport || !image) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    let previousOffset: number | undefined;
    function updatePosition() {
      if (!viewport || !image) return;
      if (preference.matches) {
        previousOffset = undefined;
        image.style.transform = "none";
        return;
      }

      const bounds = viewport.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (window.innerHeight - bounds.top) /
            (window.innerHeight + bounds.height),
        ),
      );
      const offset = (progress - 0.5) * bounds.height * travel;
      if (offset === previousOffset) return;
      previousOffset = offset;
      image.style.transform = `translate3d(0, ${offset}px, 0)`;
    }

    const stopObserving = observeScroll(viewport, updatePosition);
    window.addEventListener("resize", updatePosition);
    preference.addEventListener("change", updatePosition);

    return () => {
      stopObserving();
      window.removeEventListener("resize", updatePosition);
      preference.removeEventListener("change", updatePosition);
    };
  }, [travel]);

  return (
    <div ref={container} className={`relative overflow-hidden ${className}`}>
      <div
        ref={layer}
        className="absolute inset-x-0 inset-y-0 motion-safe:inset-y-(--parallax-inset) motion-safe:will-change-transform"
        style={
          {
            "--parallax-inset": `${-(travel * 50 + 2)}%`,
          } as CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}
