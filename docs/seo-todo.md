# Artigiani.design SEO and performance TODO

The standalone app runs on [Cloudflare Pages](cloudflare-pages.md). Create feature branches from `development`, review them against `development` and test on `development.artigiani.pages.dev` after the [branch switch](deployment.md). Promote reviewed changes to `main` for production at `https://artigiani.design`.

Check all [English and Italian routes](../src/app/constants/routes.ts), including artwork collections and interior projects. Measure search visibility and qualified inquiries by language.

### Release checks

- Run `pnpm build` then `pnpm check:seo`, or `pnpm build:pages` then `pnpm check:seo --pages` with the same environment as the build. Run once for preview and again with the production variables below. The check reads the built HTML, sitemap, media files and crawl directives.
- Ask an Italian editor to review both the language and material claims before publication. Confirm the living room wood species with the studio. The catalogue and project text need verification where walnut and mahogany descriptions differ.

## P0 · Before switching DNS

- [ ] For every translated pair, set the correct HTML language, localized title, description, main heading and self-canonical. Add reciprocal absolute `hreflang` links for `it` and `en`, including each page itself. Link language choices with ordinary anchors. Check [Google’s localized page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).
- [ ] Test the production release through Cloudflare Pages. Inspect returned HTML and HTTP headers for each final URL. Verify meaningful text and crawlable links without interaction, one correct canonical, working media and no preview hostnames. Crawl from both homepages and resolve broken links and orphan pages.
- [ ] Test a local launch build with `SITE_URL=https://artigiani.design` and `SITE_INDEXABLE=true`. Explicitly set `SITE_INDEXABLE=false` on previews to keep the deployment configuration explicit. Indexing requires the production origin and an explicit opt-in. Check `src/app/robots.ts`, `src/app/sitemap.ts` and the deployed responses. At launch, production must allow crawling, omit unintended noindex directives and list only canonical, indexable 200 URLs in all supported languages.
- [ ] Test direct links, HTTP and www redirects, missing paths and the Pages Function at `/api/inquiry`. Verify delivery to `info@artigiani.design` with a verified sender.
- [ ] Check cache headers and response bodies before and after release. Refresh stale HTML, redirects, robots.txt and sitemap.xml as needed. Verify that a cached preview noindex directive cannot reach production.

## P0 · Domain cutover and live checks

- [ ] Confirm the production Pages deployment serves the approved commit. Connect the domain separately and repeat the page and inquiry checks on the public site.
- [ ] Verify the Search Console domain property and confirm `/robots.txt` advertises `https://artigiani.design/sitemap.xml`. Submit the sitemap and inspect representative pages in both languages.

## P1 · Improve relevance and inquiries

- [ ] Assign each page a distinct visitor question using real query data. Test “pannelli decorativi in legno” and “Italian sculptural wall panels” as starting themes. Write natural page titles and summaries in each language. Review snippets against the actual page content.
- [ ] Explain the collection on the homepage. On product pages publish verified materials, sizes, finishes, installation options and how to request a quote. Link relevant room examples and the compositions PDF. Keep key facts in HTML.
- [ ] Give each room page unique design context, panel choices and descriptive image captions. Distinguish concepts from completed installations. Link back to featured designs and contact. Use descriptive alt text for informative images and empty alt text for decorative duplicates.
- [ ] Verify maker credentials on About and business details on Contact. Check existing `src/app/_components/PageFrame.tsx` against visible facts. Validate eligible markup in [Rich Results Test](https://search.google.com/test/rich-results). Add product markup only where supported by accurate visible details.
- [ ] Track successful organic inquiries separately from contact clicks and PDF downloads. Verify a failed form submission never counts as a lead. Exclude personal form data from analytics.

## P1 · Measure and improve performance

- [ ] Establish a fresh baseline on the pre-launch Cloudflare Pages deployment and verify on production. Use the [historical Cloudflare review](cloudflare-performance-review.md) only for context. Smaller images previously coincided with slower mobile homepage LCP.
- [ ] Run three cold-cache Lighthouse tests per page on mobile and desktop under identical settings. Record median score, LCP, TBT, CLS, transferred bytes, LCP element, browser version and throttling. Expand the table for every approved locale and product URL. Dashes indicate pending measurements.

| Current route              | First investigation                                | Mobile before → after | Desktop before → after | Verified |
| -------------------------- | -------------------------------------------------- | --------------------- | ---------------------- | -------- |
| `/`                        | Hero discovery, fonts and opening fade             | —                     | —                      | Pending  |
| `/about`                   | Portrait sizing and font shifts                    | —                     | —                      | Pending  |
| `/products`                | First image priority, alternate scenes and dialogs | —                     | —                      | Pending  |
| `/designs/living-room`     | Selected image widths and transfer                 | —                     | —                      | Pending  |
| `/designs/master-bedroom`  | Offscreen gallery requests                         | —                     | —                      | Pending  |
| `/designs/hotel-reception` | Hero transfer and scroll rendering                 | —                     | —                      | Pending  |
| `/contact`                 | Form responsiveness and Turnstile loading          | —                     | —                      | Pending  |

- [ ] Use traces to prioritize fixes. Check responsive image variants, reserved dimensions, font loading, cache headers and long JavaScript tasks. Remeasure after each change. Test navigation, scene selection, scrolling, reduced motion and form completion on both device sizes. Preserve the opening fade and artwork quality.
- [ ] Check [field Core Web Vitals](https://web.dev/articles/vitals) separately at the 75th percentile on mobile and desktop. Target LCP ≤ 2.5 seconds, INP ≤ 200 ms and CLS ≤ 0.1. Mark insufficient field data as unknown.

## P2 · After launch

- [ ] Daily during week one, review errors, indexing exclusions, selected canonicals and inquiry failures. Recheck fixes on the public domain.
- [ ] At days 28, 56 and 90 compare equal periods against the baseline when available by language and query group. Investigate lost impressions before rewriting titles. For high impressions and low CTR, compare ranking position and search intent first.
- [ ] Monthly, use actual customer questions to improve weak pages. Request updated links from existing design partners and pursue credited features with original project photography. Review organic inquiries alongside non-branded clicks and record which changes helped.
