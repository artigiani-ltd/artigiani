import type { ImageLoaderProps } from "next/image";

export default function staticImageLoader({ src, width }: ImageLoaderProps) {
  if (!src.startsWith("/_next/static/media/")) {
    throw new Error(
      "Static images must use local imports for content hashing.",
    );
  }
  return `${src}.w${width}.webp`;
}
