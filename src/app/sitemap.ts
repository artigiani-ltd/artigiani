import type { MetadataRoute } from "next";
import { isIndexable } from "./constants/indexing";
import { routes, type PageKey, pagePath } from "./constants/routes";
import { absolute, pageInfo } from "./constants/site-metadata";

export function generateStaticParams() {
  return [{}];
}
export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return [];
  return (Object.keys(routes) as PageKey[]).flatMap((key) =>
    [false, true].map((it) => ({
      url: absolute(pagePath(key, it)),
      images: pageInfo(key, it).images.map(absolute),
    })),
  );
}
