import type { MetadataRoute } from "next";
import { isIndexable } from "./constants/indexing";
import { siteUrl } from "./constants/site-url";
import { designs } from "./constants/designs";

// Explicit prerendering also supports Pages export without disabling Cache Components elsewhere.
export function generateStaticParams() {
  return [{}];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return isIndexable
    ? [
        { url: siteUrl.href },
        { url: new URL("/about", siteUrl).href },
        { url: new URL("/products", siteUrl).href },
        { url: new URL("/contact", siteUrl).href },
        ...designs.map(({ slug }) => ({
          url: new URL(`/designs/${slug}`, siteUrl).href,
        })),
      ]
    : [];
}
