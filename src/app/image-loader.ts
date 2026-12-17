"use client";

import type { ImageLoaderProps } from "next/image";
import { pagesImagePath } from "./pages-image-path.mjs";

export default function imageLoader({ src, width }: ImageLoaderProps) {
  return `${pagesImagePath}${src}/${width}.webp`;
}
