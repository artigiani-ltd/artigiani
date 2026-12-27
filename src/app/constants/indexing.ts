import { siteUrl } from "./site-url";
export const isIndexable =
  process.env.NODE_ENV === "production" &&
  process.env.SITE_INDEXABLE === "true" &&
  siteUrl.origin === "https://artigiani.design";
