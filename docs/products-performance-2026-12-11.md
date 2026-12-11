# Products branch performance check - 11 December 2026

Scope: current feat/products-page branch, including committed changes. Route inventory was cross-checked against App Router page files, the fresh production build, sitemap.xml, design constants and internal navigation. Seven content pages; no locale variants. The three design slugs below are the valid generated parameters. Metadata endpoints and the generated 404 are excluded from content-page measurements. No content pages were inaccessible.

## Conditions

Local Next.js production build: pnpm build, then pnpm start --port 3102 at http://localhost:3102. Lighthouse 13.8.0, Chromium 159.0.8154.6, sequential runs with browser storage reset and browser HTTP cache cleared by Lighthouse. The server image cache persisted across runs; image encoding is not a controlled cold-server benchmark. No builds or browser verification ran during measurement.

Mobile: 412x823, DPR 1.75, simulated 150 ms RTT, 1638.4 Kbps, 4x CPU slowdown. Desktop: 1350x940, DPR 1, simulated 40 ms RTT, 10240 Kbps, 1x CPU. One initial and final run per page/device. Values below are observations, not statistically isolated causal timing improvements. In particular, unedited design pages varied substantially. No claimed deployed or field Core Web Vitals improvement.

## Change and network evidence

ProductHero now uses eager loading with high fetch priority for its initial Flower image, and lazy loading with low priority for the three alternatives. This follows the installed Next.js image documentation instead of combining preload with loading/fetchPriority. The browser previously assigned High priority to all four hero requests. Final network traces show High for Flower and Low for the other three, and Lighthouse's LCP priority checklist now passes. All four image elements remain mounted for scene selection; image source, dimensions, quality and transition timing are unchanged. No dependencies or asset conversions were added.

Mobile hero responses were approximately 25, 97, 133 and 40 KB at 640px width; desktop selected 512px variants. next/image already resizes and encodes these source JPEGs. The priority adjustment changes scheduling, not their payload. Desktop master-bedroom transfer varied, consistent with nearby lazy images entering the loading window; no source on that page changed.

## Measurements

Baseline -> final. LCP in seconds, TBT in milliseconds, CLS unitless; transfer in KiB.

### mobile

| URL                      | Score      | LCP          | TBT      | CLS              | Transfer   |
| ------------------------ | ---------- | ------------ | -------- | ---------------- | ---------- |
| /                        | 96 -> 98   | 2.67 -> 2.43 | 76 -> 41 | 0.0000 -> 0.0000 | 779 -> 779 |
| /about                   | 100 -> 100 | 1.75 -> 1.75 | 29 -> 42 | 0.0006 -> 0.0006 | 709 -> 709 |
| /products                | 99 -> 100  | 2.15 -> 1.62 | 50 -> 25 | 0.0000 -> 0.0000 | 850 -> 850 |
| /contact                 | 100 -> 100 | 1.38 -> 1.38 | 27 -> 33 | 0.0000 -> 0.0000 | 441 -> 441 |
| /designs/living-room     | 95 -> 98   | 2.89 -> 2.50 | 26 -> 38 | 0.0000 -> 0.0000 | 579 -> 579 |
| /designs/master-bedroom  | 96 -> 100  | 2.80 -> 1.75 | 46 -> 25 | 0.0000 -> 0.0000 | 554 -> 554 |
| /designs/hotel-reception | 97 -> 99   | 2.51 -> 1.86 | 22 -> 31 | 0.0000 -> 0.0000 | 555 -> 555 |

### desktop

| URL                      | Score      | LCP          | TBT    | CLS              | Transfer   |
| ------------------------ | ---------- | ------------ | ------ | ---------------- | ---------- |
| /                        | 100 -> 100 | 0.56 -> 0.63 | 0 -> 0 | 0.0000 -> 0.0000 | 862 -> 862 |
| /about                   | 100 -> 100 | 0.55 -> 0.57 | 0 -> 0 | 0.0008 -> 0.0008 | 878 -> 878 |
| /products                | 100 -> 100 | 0.56 -> 0.41 | 0 -> 0 | 0.0000 -> 0.0000 | 873 -> 873 |
| /contact                 | 100 -> 100 | 0.35 -> 0.36 | 0 -> 0 | 0.0000 -> 0.0000 | 441 -> 441 |
| /designs/living-room     | 100 -> 100 | 0.62 -> 0.61 | 0 -> 0 | 0.0000 -> 0.0000 | 662 -> 662 |
| /designs/master-bedroom  | 100 -> 100 | 0.60 -> 0.61 | 0 -> 0 | 0.0000 -> 0.0000 | 650 -> 690 |
| /designs/hotel-reception | 100 -> 100 | 0.50 -> 0.54 | 0 -> 0 | 0.0000 -> 0.0000 | 636 -> 636 |

## Page assessment and coverage

| URL                      | Assessment/action                                                                                                   | Verification                                                                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| /                        | Opening animation and hero scene timing influence LCP; low TBT, zero CLS. No demonstrated issue requiring a change. | Mobile/desktop measurements; direct entry, scrolling, normal/reduced motion, internal Products navigation.                                              |
| /about                   | Low TBT, negligible CLS; responsive imagery already delivered. No change warranted.                                 | Mobile/desktop measurements and browser scrolling, normal/reduced motion.                                                                               |
| /products                | Four overlapping hero requests competed at High priority; explicitly prioritize the initial image.                  | Mobile/desktop before/after measurements; all four family selections and decoded images; dialog open/Escape close; scrolling and normal/reduced motion. |
| /contact                 | Low TBT and zero CLS; existing challenge loading remains untouched. No change warranted.                            | Mobile/desktop measurements and browser scrolling, normal/reduced motion. Live inquiry submission not exercised.                                        |
| /designs/living-room     | Mobile timing varies; low TBT and zero CLS. Existing preload and magnifier preserved; no source change warranted.   | Mobile/desktop measurements and browser scrolling, normal/reduced motion.                                                                               |
| /designs/master-bedroom  | Mobile timing varies; low TBT and zero CLS. No source change warranted.                                             | Mobile/desktop measurements and browser scrolling, normal/reduced motion.                                                                               |
| /designs/hotel-reception | Low TBT and zero CLS. No source change warranted.                                                                   | Mobile/desktop measurements and browser scrolling, normal/reduced motion.                                                                               |

Browser checks use 390x900 and 1440x900 viewports. All seven pages returned 200 with no page errors or horizontal overflow. All 14 reduced-motion viewport screenshots matched their baselines pixel for pixel. Normal-motion pages were also exercised, including product selections and dialogs. Baseline and final screenshots are retained externally, along with raw Lighthouse JSON, settings and helper scripts, in D:/Tools/Codex/temp/artigiani-cloudflare-qa/products-performance. Raw reports and temporary dependencies are outside the repository.

Checks: pnpm lint, pnpm build, git diff --check. The pre-existing next-env.d.ts production route-type imports were preserved.

Limitations: the Cloudflare Pages lossless image pipeline and deployed site were not remeasured in this pass; these Next.js optimizer results must not be presented as Cloudflare delivery scores. No live email submissions, field data, or load/capacity test. No statistical speedup claim from single-run timing differences; the confirmed improvement is request prioritization.
