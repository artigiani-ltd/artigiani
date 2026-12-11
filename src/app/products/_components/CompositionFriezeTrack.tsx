"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function CompositionFriezeTrack({ children }: { children: ReactNode }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;

    const updatePosition = () => {
      frame = null;
      if (preference.matches) {
        track.style.removeProperty("transform");
        return;
      }

      const bounds = viewport.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(
          1,
          (window.innerHeight - bounds.top) /
            (window.innerHeight + bounds.height),
        ),
      );
      track.style.transform = `translateX(calc(var(--frieze-travel) * ${-progress}))`;
    };

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updatePosition);
    }

    updatePosition();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    preference.addEventListener("change", scheduleUpdate);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      preference.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  return (
    <div
      ref={viewportRef}
      aria-hidden="true"
      className="my-6 overflow-clip [--frieze-travel:clamp(72px,18vw,192px)] md:my-8"
    >
      <div
        ref={trackRef}
        className="grid w-[max(100%+var(--frieze-travel),76rem)] grid-flow-col auto-cols-fr items-center gap-5 px-4 mix-blend-multiply md:gap-7"
      >
        {children}
      </div>
    </div>
  );
}
