"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import imageLoader from "@/app/image-loader";

export function LoadingImage(props: ImageProps) {
  const { src } = props;
  const source =
    typeof src === "string"
      ? src
      : "default" in src
        ? src.default.src
        : src.src;

  return <ImageWithSkeleton key={source} {...props} />;
}

function ImageWithSkeleton({
  alt,
  onLoad,
  onError,
  style,
  ...props
}: ImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const imageData =
    typeof props.src === "string"
      ? undefined
      : "default" in props.src
        ? props.src.default
        : props.src;
  const width = imageData?.width ?? props.width ?? 1;
  const height = imageData?.height ?? props.height ?? 1;
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="white"/></svg>`;

  return (
    <Image
      {...props}
      loader={
        process.env.PAGES_EXPORT === "true" && imageData && !props.loader
          ? ({ src, width }) =>
              imageLoader({ src, width: Math.min(width, imageData.width) })
          : props.loader
      }
      alt={alt}
      data-image-loading={isLoading ? "" : undefined}
      style={{
        ...style,
        ...(isLoading && {
          maskImage: `url("data:image/svg+xml,${encodeURIComponent(mask)}")`,
          maskSize: style?.objectFit,
          maskPosition: style?.objectPosition,
        }),
      }}
      ref={(image) => {
        if (image?.complete) setIsLoading(false);
      }}
      onLoad={(event) => {
        setIsLoading(false);
        onLoad?.(event);
      }}
      onError={(event) => {
        setIsLoading(false);
        onError?.(event);
      }}
    />
  );
}
