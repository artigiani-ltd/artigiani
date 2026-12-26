import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { routes } from "../src/app/constants/routes.ts";

const exported = process.argv.includes("--pages");
const base = exported ? "out" : ".next/server/app";
const origin = new URL(process.env.SITE_URL ?? "https://artigiani.design")
  .origin;
const production =
  process.env.SITE_INDEXABLE === "true" &&
  origin === "https://artigiani.design";
const read = (path) => readFileSync(base + path, "utf8");
const assetExists = (path) =>
  existsSync(
    (exported ? "out" : path.startsWith("/_next/") ? ".next" : "public") +
      (exported ? path : path.replace(/^\/_next\//, "/")),
  );
const url = (path) => new URL(path, origin).href;
const pairs = Object.values(routes);
const paths = pairs.flatMap(({ en, it }) => [en, it]);
const pages = new Map(
  paths.map((path) => [path, read((path === "/" ? "/index" : path) + ".html")]),
);
const sitemap = read(exported ? "/sitemap.xml" : "/sitemap.xml.body");
const robots = read(exported ? "/robots.txt" : "/robots.txt.body");
const locations = Array.from(
  sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
  (m) => m[1],
);
assert.deepEqual(locations.sort(), production ? paths.map(url).sort() : []);
assert.ok(
  robots.includes(
    production ? "Sitemap: " + url("/sitemap.xml") : "Disallow: /",
  ),
);
if (exported)
  assert.equal(
    read("/_headers").includes("X-Robots-Tag: noindex"),
    !production,
  );
const titles = new Set();
const descriptions = new Set();
const links = new Map();
for (const pair of pairs)
  for (const lang of ["it", "en"]) {
    const path = pair[lang];
    const html = pages
      .get(path)
      .replaceAll('href="' + origin + '"', 'href="' + origin + '/"');
    const check = (condition, message) =>
      assert.ok(condition, path + " " + message);
    check(html.includes('<html lang="' + lang + '"'), "wrong language");
    check(
      html.match(/<h1[ >]/g)?.length === 1 && !html.includes('hidden id="S:0"'),
      "missing or streamed H1",
    );
    check(
      html.match(/<link rel="canonical"/g)?.length === 1 &&
        html.includes('rel="canonical" href="' + url(path) + '"'),
      "wrong canonical",
    );
    for (const [code, target] of Object.entries({
      ...pair,
      "x-default": pair.en,
    })) {
      check(
        html.includes(
          'rel="alternate" hrefLang="' + code + '" href="' + url(target) + '"',
        ),
        "missing alternate " + code,
      );
    }
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(
      /<meta name="description" content="([^"]+)"/,
    )?.[1];
    check(title && !titles.has(title), "missing or duplicate title");
    check(
      description && !descriptions.has(description),
      "missing or duplicate description",
    );
    titles.add(title);
    descriptions.add(description);
    check(
      html.includes(
        '<meta name="robots" content="' +
          (production ? "index, follow" : "noindex, nofollow") +
          '"',
      ),
      "wrong robots",
    );
    const graph = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1],
    )["@graph"];
    const page = graph.find(
      (node) => node.url === url(path) && node.inLanguage === lang,
    );
    check(page, "missing structured page data");
    if (/^\/(products|it\/collezione)\//.test(path))
      check(page.mainEntity?.["@type"] === "VisualArtwork", "missing artwork");
    const image = page.primaryImageOfPage.contentUrl;
    check(
      assetExists(new URL(image).pathname),
      "missing primary image " + image,
    );
    check(
      html.includes('property="og:image" content="' + image + '"'),
      "wrong social image",
    );
    if (production)
      check(
        sitemap
          .split("<loc>" + url(path) + "</loc>")[1]
          .split("</url>")[0]
          .includes("<image:loc>" + image + "</image:loc>"),
        "primary image absent from sitemap",
      );
    const destinations = new Set();
    for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      const target = new URL(href, url(path));
      if (target.origin !== origin) continue;
      if (target.pathname.endsWith(".pdf")) {
        check(assetExists(target.pathname), href);
        continue;
      }
      check(pages.has(target.pathname), "broken link " + href);
      if (target.hash)
        check(
          pages
            .get(target.pathname)
            .includes('id="' + target.hash.slice(1) + '"'),
          "broken anchor " + href,
        );
      destinations.add(target.pathname);
    }
    check(
      destinations.has(pair[lang === "it" ? "en" : "it"]),
      "missing language link",
    );
    links.set(path, destinations);
  }
const reachable = new Set(["/"]);
for (const path of reachable)
  for (const destination of links.get(path)) reachable.add(destination);
assert.deepEqual(reachable, new Set(paths));
for (const [, image] of sitemap.matchAll(/<image:loc>(.*?)<\/image:loc>/g))
  assert.ok(assetExists(new URL(image).pathname), image);
console.log(
  "Verified",
  paths.length,
  production ? "indexable" : "non-indexable",
  "pages in",
  base,
);
