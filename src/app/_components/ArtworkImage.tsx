"use client";

import type { StaticImageData } from "next/image";
import { LoadingImage } from "@/components/images/LoadingImage";
import { useRef, type PointerEvent } from "react";

type ArtworkImageProps = {
  src: StaticImageData;
  alt: string;
  className: string;
  sizes: string;
  quality?: number;
  fit?: "cover" | "contain";
  zoomOnHover?: boolean;
  preload?: boolean;
};

export function ArtworkImage({
  src,
  alt,
  className,
  sizes,
  quality,
  fit = "cover",
  zoomOnHover = true,
  preload = false,
}: ArtworkImageProps) {
  const lensRef = useRef<HTMLSpanElement>(null);

  function updateMagnifier(event: PointerEvent<HTMLDivElement>) {
    const lens = lensRef.current;
    if (!lens || event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const image = event.currentTarget.querySelector("img");
    if (!image) return;

    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;
    const imageStyle = getComputedStyle(image);
    lens.style.left = `${pointerX}px`;
    lens.style.top = `${pointerY}px`;
    lens.style.setProperty("--image-width", `${bounds.width * 2}px`);
    lens.style.setProperty("--image-height", `${bounds.height * 2}px`);
    lens.style.setProperty("--image-left", `${80 - pointerX * 2}px`);
    lens.style.setProperty("--image-top", `${80 - pointerY * 2}px`);
    lens.style.setProperty("--image-position", imageStyle.objectPosition);
    lens.style.setProperty("--image-source", `url("${src.src}")`);
  }

  return (
    <div
      data-reveal="image"
      onPointerEnter={zoomOnHover ? updateMagnifier : undefined}
      onPointerMove={zoomOnHover ? updateMagnifier : undefined}
      className={`${zoomOnHover ? "group/artwork cursor-zoom-in " : ""}relative overflow-hidden bg-background ${className}`}
    >
      <LoadingImage
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        preload={preload}
        className={fit === "contain" ? "object-contain" : "object-cover"}
      />
      {zoomOnHover && (
        <span
          ref={lensRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-10 hidden size-40 -translate-1/2 overflow-hidden rounded-full border-2 border-foreground bg-background shadow-xl [@media(hover:hover)_and_(pointer:fine)]:group-hover/artwork:block"
        >
          <span
            className="absolute h-(--image-height) w-(--image-width) bg-background bg-no-repeat"
            style={{
              left: "var(--image-left)",
              top: "var(--image-top)",
              backgroundImage: "var(--image-source)",
              backgroundSize: fit,
              backgroundPosition: "var(--image-position)",
            }}
          />
        </span>
      )}
    </div>
  );
}
