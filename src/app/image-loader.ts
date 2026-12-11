"use client";

import type { ImageLoaderProps } from "next/image";

export default function imageLoader({ src, width }: ImageLoaderProps) {
  return `/_images${src}/${width}.webp`;
}
