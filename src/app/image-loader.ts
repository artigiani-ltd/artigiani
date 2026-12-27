"use client";

import type { ImageLoaderProps } from "next/image";
import { maxDrawingWidth, pagesImagePath } from "./pages-image-path.mjs";

export default function imageLoader({ src, width }: ImageLoaderProps) {
  const size = src.startsWith("/images/Artissimo_asset_library/")
    ? Math.min(width, maxDrawingWidth)
    : width;
  return `${pagesImagePath}${src}/${size}.webp`;
}
