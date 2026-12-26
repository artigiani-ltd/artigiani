# Artigiani.design SEO and performance TODO

The team built the Next.js redesign previewed at [artigiani.pages.dev](https://artigiani.pages.dev). A different team built the existing WordPress site. At launch, visitors will keep using **https://artigiani.design**. The domain will point to the production release of the redesign.

**Pre-launch status:** `artigiani.design` still serves the previous WordPress site. The switch to the `main` release through AWS CloudFront is pending. The [Cloudflare Pages instructions](cloudflare-pages.md) still describe staging at `artigiani.pages.dev`. Their proposed production Pages setup is superseded for this plan.

- [ ] Keep staging on `development` with indexing disabled. Identify the production CloudFront distribution, origin, release workflow and rollback procedure. Verify domain aliases, HTTPS coverage and DNS targets before switching traffic.

Protect existing Italian and English search traffic during the redesign launch, then grow qualified organic inquiries for Artissimo 100 and bespoke wall art. Measure Google visibility by query, country and language. A first-place ranking cannot be guaranteed.

On 26 December 2026 the public [WordPress page sitemap](https://artigiani.design/page-sitemap.xml) listed 21 URLs and [95 distinct images](legacy-images.csv). The redesign has 11 English pages at the root and 11 Italian pages under `/it`. The [route pairs](../src/app/constants/routes.ts) include the four dedicated artwork families and three interior projects.

### Release checks

- Run `pnpm build` then `pnpm check:seo`, or `pnpm build:pages` then `pnpm check:seo --pages` with the same environment as the build. Run once for staging and again with the production variables below. The check reads the built HTML, sitemap, media files and crawl directives.
- The [CloudFront viewer-request function](../deployment/cloudfront-redirects.js) maps 18 changed WordPress paths and two sitemaps. Test it in JavaScript runtime 2.0 on a staging distribution before associating it with production. If an existing function resolves extensionless URLs, integrate redirects before its origin rewrites. Preserve the previous association for rollback. The function is separate from Next.js and the Pages export.
- Keep `/` in English and link directly to `/it`. Monitor Italian homepage traffic across both paths because the old Italian homepage URL now serves English. Keep both privacy routes on the previous origin until approved replacements exist. Preserve the old uploads path until the inventoried images have been matched to authorized originals.
- Ask an Italian editor to review both the language and material claims before publication. Confirm the living room wood species with the studio. The catalogue and project text need verification where walnut and mahogany descriptions differ.

## P0 · Before moving content

The previous developer is unavailable. Start the public inventory now while Artigiani checks account access.

- [ ] Save the live sitemaps and follow links from both language menus. Capture public page text, metadata, screenshots, image URLs and approved PDFs. Record source URLs and redirects. Check the saved files offline before cutover. This archive cannot restore the WordPress database, private submissions or server configuration.
- [ ] Use the images supplied by Artigiani’s owner as the source for the redesign. Match legacy image URLs to the corresponding owner files, preserve captions and credits, and generate responsive variants from the best available originals. Check crops and detail on mobile and desktop.
- [ ] Ask Artigiani which registrar, DNS and hosting accounts it controls. If needed, have the registered owner recover access directly through the providers. Obtain a full WordPress backup if hosting access permits. Keep backups and private exports outside Git.
- [ ] Before switching traffic, confirm who can change the domain’s DNS. Record the current website records and rollback steps. If moving nameservers, obtain and reconcile the complete zone, including email and verification records. Public DNS lookups alone cannot establish a complete inventory. Confirm whether the old host will remain available for rollback.
- [ ] With authorized DNS access, verify the artigiani.design Domain property in Google Search Console and preserve verification through cutover. Use any available Search Console data and traffic logs to find additional URLs. Export up to 90 days and the same period last year where available. Save clicks, impressions, CTR and average position by landing page, query, country and device. Separate branded and discovery searches. Record indexed pages, linked URLs and organic inquiries if tracked. If historical data is unavailable, record the gap and start a baseline from the first available date.
- [x] Use the English root and Italian subdirectory with reciprocal page links.
- [ ] For each source URL, record its language, traffic, title, description, main heading, copy, images, captions, downloads, internal links, final URL, response code and review status. Transfer useful details and original authorized media. Compare each destination with its source in both languages and obtain editorial approval.

### WordPress transfer worksheet

Paths are relative to https://artigiani.design. The last column identifies existing app content to review. It is **not a redirect map**. A dash means no counterpart appeared in the sitemap. Verify language and equivalence from the page itself.

| Content         | Italian source                        | English source                         | App coverage or decision                                   |
| --------------- | ------------------------------------- | -------------------------------------- | ---------------------------------------------------------- |
| Home            | `/`                                   | `/en/artigiani-design-en/`             | `/` and maker story in `/about`                            |
| Products        | `/prodotti/`                          | —                                      | `/products`                                                |
| Flower          | `/artissimo-100-flower-design/`       | `/en/artissimo-100-flower-design-en/`  | `/it/collezione/flower` and `/products/flower`             |
| Wave            | `/artissimo-100-wave-design/`         | `/en/artissimo-100-wave/`              | `/it/collezione/wave` and `/products/wave`                 |
| Wave Cluster    | `/artissimo-100-wave-cluster-design/` | `/en/artissimo-100-wave-cluster/`      | `/it/collezione/wave-cluster` and `/products/wave-cluster` |
| Rain Drops      | `/artissimo-100-rain-drops-design/`   | `/en/artissimo-100-rain-drops/`        | `/it/collezione/rain-drops` and `/products/rain-drops`     |
| Living room     | `/artissimo100-living-room/`          | `/en/artissimo-100-living-room/`       | `/designs/living-room`                                     |
| Master bedroom  | `/artissimo-100-master-bedroom-2/`    | `/en/artissimo-100-master-bedroom/`    | `/designs/master-bedroom`                                  |
| Hotel reception | `/artissimo-100-hotel-reception/`     | `/en/artissimo-100-hotel-reception-2/` | `/designs/hotel-reception`                                 |
| Contact         | `/contatti/`                          | `/en/contacts/`                        | `/contact`                                                 |
| Privacy         | `/privacy-policy-2/`                  | `/en/privacy-policy/`                  | Confirm current policies and approve destinations          |

- [ ] Review the eight dedicated artwork pages against the previous content and approve the translations, captions, dimensions and finishes.
- [ ] Keep working URLs where practical. For changed paths, implement one permanent 301 to the final equivalent URL at the CloudFront edge or origin. Test query-dependent rules explicitly. Do not rely on the Pages `public/_redirects` file for production. Preserve valuable media URLs or redirect to matching assets. Return real 404s for intentionally retired resources with no equivalent. Avoid blanket redirects to home or the catalog.

## P0 · Before switching DNS

- [ ] For every translated pair, set the correct HTML language, localized title, description, main heading and self-canonical. Add reciprocal absolute `hreflang` links for `it` and `en`, including each page itself. Link language choices with ordinary anchors. Check [Google’s localized page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).
- [ ] Test the production release through CloudFront. Inspect returned HTML and HTTP headers for each final URL. Verify meaningful text and crawlable links without interaction, one correct canonical, working media and no staging hostnames. Crawl from both homepages and resolve broken links and orphan pages.
- [ ] Set production build variables `SITE_URL=https://artigiani.design` and `SITE_INDEXABLE=true`. Explicitly set `SITE_INDEXABLE=false` on previews to keep the deployment configuration explicit. Indexing requires the production origin and an explicit opt-in. Check `src/app/robots.ts`, `src/app/sitemap.ts` and the deployed responses. Production must allow crawling, omit unintended noindex directives and list only canonical, indexable 200 URLs in all supported languages.
- [ ] Test every mapped URL through CloudFront and repeat after cutover. Check HTTP, www, trailing slashes, direct entry, missing paths and the inquiry flow. Record first status, redirect hops, final status, language and canonical. Resolve loops, unrelated destinations, broken assets and unexpected 404s before sign-off.
- [ ] Verify that `/api/inquiry` reaches the intended backend through CloudFront and accepts form submissions. The repository includes a Pages Function. Confirm how production routes to it or its replacement.
- [ ] Check cache headers and response bodies before and after release. Refresh stale HTML, redirects, robots.txt and sitemap.xml as needed. Verify that a cached staging noindex directive cannot reach production.

## P0 · Domain cutover and live checks

- [ ] Promote the reviewed redesign to `main` if needed. Confirm CloudFront serves the intended commit and the pre-launch checks pass before pointing `artigiani.design` to the distribution. Merging to `main` and changing DNS are separate steps.
- [ ] After the switch, repeat the URL and inquiry checks on `https://artigiani.design`. Verify the redesign is live and keep the previous DNS settings available for rollback.
- [ ] At launch verify live `/robots.txt` advertises `https://artigiani.design/sitemap.xml`. Submit it in Search Console and update references to WordPress `/sitemap_index.xml`. Inspect representative pages in each language and high-traffic destinations with URL Inspection. Keep redirects for at least a year, preferably longer for linked URLs. See [Google’s site move checklist](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

## P1 · Improve relevance and inquiries

- [ ] Assign each page a distinct visitor question using real query data. Test “pannelli decorativi in legno” and “Italian sculptural wall panels” as starting themes. Write natural page titles and summaries in each language. Review snippets against the actual page content.
- [ ] Explain the collection on the homepage. On product pages publish verified materials, sizes, finishes, installation options and how to request a quote. Link relevant room examples and the compositions PDF. Keep key facts in HTML.
- [ ] Give each room page unique design context, panel choices and descriptive image captions. Distinguish concepts from completed installations. Link back to featured designs and contact. Use descriptive alt text for informative images and empty alt text for decorative duplicates.
- [ ] Verify maker credentials on About and business details on Contact. Check existing `src/app/_components/PageFrame.tsx` against visible facts. Validate eligible markup in [Rich Results Test](https://search.google.com/test/rich-results). Add product markup only where supported by accurate visible details.
- [ ] Track successful organic inquiries separately from contact clicks and PDF downloads. Verify a failed form submission never counts as a lead. Exclude personal form data from analytics.

## P1 · Measure and improve performance

- [ ] Establish a fresh baseline on the pre-launch CloudFront deployment before adding media, repeat after transfer and verify on production. Use the [historical Cloudflare review](cloudflare-performance-review.md) only for context. Smaller images previously coincided with slower mobile homepage LCP.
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

- [ ] Daily during week one, review errors, indexing exclusions, selected canonicals and inquiry failures. Prioritize lost landing pages with previous clicks or backlinks. Recheck fixes on the public domain.
- [ ] At days 28, 56 and 90 compare equal periods against the baseline when available by language and query group. Combine old and new URL performance for moved pages. Investigate lost impressions before rewriting titles. For high impressions and low CTR, compare ranking position and search intent first.
- [ ] Monthly, use actual customer questions to improve weak pages. Request updated links from existing design partners and pursue credited features with original project photography. Review organic inquiries alongside non-branded clicks and record which changes helped.
