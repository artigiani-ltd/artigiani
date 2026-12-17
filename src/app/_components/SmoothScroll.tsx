"use client";

import Lenis from "lenis";
import { useEffect } from "react";

const scrollUpdates = new Set<() => void>();

export function observeScroll(element: HTMLElement, update: () => void) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        scrollUpdates.add(update);
        update();
      } else {
        scrollUpdates.delete(update);
      }
    },
    { rootMargin: "200px" },
  );
  observer.observe(element);
  return () => {
    observer.disconnect();
    scrollUpdates.delete(update);
  };
}

export function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia(
      "(min-width: 640px) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let lenis: Lenis | undefined;

    let lastScroll = window.scrollY;

    function updateScroll() {
      // Lenis and the native scroll event can report the same position.
      if (lastScroll === window.scrollY) return;
      lastScroll = window.scrollY;
      scrollUpdates.forEach((update) => update());
    }

    function syncScroll() {
      lenis?.destroy();
      lenis = preference.matches
        ? new Lenis({ autoRaf: true, lerp: 0.16 })
        : undefined;
      lenis?.on("scroll", updateScroll);
    }

    syncScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    preference.addEventListener("change", syncScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      preference.removeEventListener("change", syncScroll);
      lenis?.destroy();
    };
  }, []);

  return null;
}
