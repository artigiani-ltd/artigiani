# Cloudflare performance review — 11 December 2026

The app remains a static Cloudflare Pages export with one inquiry Function.
No paid infrastructure or project dependencies were added. The strongest remaining
loading opportunity is smaller display-image files; that experiment is deferred
at the owner's request. Original files and lossless display encoding are unchanged.

## Scope and conditions

The seven content URLs below were discovered from App Router page files, the
production build, the production sitemap, design constants, and navigation.
No locale variants or additional dynamic route parameters exist in this build.
The custom 404 was checked separately; API and metadata endpoints are not pages.

Lighthouse 13.8.0 ran sequentially in Chromium 159.0.8154.6 on Windows, with fresh
browser storage for each run. Mobile used a 412×823 viewport, DPR 1.75, simulated
150ms RTT/1,638.4 Kbps throughput and 4× CPU slowdown. Desktop used Lighthouse's
desktop preset (1,350×940, DPR 1, simulated desktop throttling). Raw JSON reports,
browser tools, and screenshots were kept outside the repository.

The Next.js production reference used `pnpm build` and `pnpm start --port 3101`.
The Cloudflare target used `pnpm build:pages` and Wrangler Pages preview on
`http://127.0.0.1:8789`. Both builds completed successfully. Pages uses
pre-generated lossless WebP files, while the standard Next.js server uses its
runtime image optimizer; these are distinct targets, not a before/after hosting
comparison. No builds or other browser audits ran alongside Lighthouse.

The baseline was captured after the staging/verification setup but before the
additional loading adjustments. Intermediate repeat runs confirmed timing
variation. The tables show initial baseline → final release; small score or timing
changes are not proof of a causal gain. The homepage was not changed by the image
loading adjustments and provides an example of this variance. The initial Next.js
contact reference had no public widget key, so its transferred bytes are not a
controlled comparison with the configured final widget.

These are local lab results, not production-domain field Core Web Vitals, a
concurrent-user capacity test, or a guarantee of a deployed Lighthouse score.
`artigiani.design` has not been switched to this app. Staging headers and browser
behavior were also checked separately on `https://artigiani.pages.dev`.

## Cloudflare Pages measurements

Values are baseline → final. LCP is seconds, TBT is milliseconds, CLS is unitless,
and transfer is MiB. All seven URLs returned 200 and were checked at mobile and
desktop widths, with normal and reduced motion.

### Mobile

| URL                      | Score   | LCP (s)     | TBT (ms) | CLS             | Transfer (MiB) |
| ------------------------ | ------- | ----------- | -------- | --------------- | -------------- |
| /                        | 90 → 88 | 3.62 → 3.85 | 27 → 19  | 0.0000 → 0.0000 | 3.05 → 3.05    |
| /about                   | 89 → 91 | 3.68 → 3.49 | 18 → 22  | 0.0000 → 0.0006 | 3.50 → 3.50    |
| /products                | 92 → 92 | 3.35 → 3.29 | 20 → 17  | 0.0000 → 0.0000 | 1.48 → 1.48    |
| /contact                 | 92 → 92 | 3.35 → 3.39 | 18 → 32  | 0.0000 → 0.0000 | 0.94 → 0.71    |
| /designs/living-room     | 92 → 90 | 3.31 → 3.62 | 17 → 16  | 0.0000 → 0.0000 | 1.90 → 1.90    |
| /designs/master-bedroom  | 91 → 90 | 3.43 → 3.57 | 26 → 21  | 0.0000 → 0.0000 | 1.85 → 1.85    |
| /designs/hotel-reception | 91 → 91 | 3.44 → 3.42 | 21 → 28  | 0.0000 → 0.0000 | 1.76 → 1.76    |

### Desktop

| URL                      | Score   | LCP (s)     | TBT (ms) | CLS             | Transfer (MiB) |
| ------------------------ | ------- | ----------- | -------- | --------------- | -------------- |
| /                        | 97 → 96 | 1.18 → 1.31 | 0 → 0    | 0.0000 → 0.0000 | 4.24 → 4.24    |
| /about                   | 95 → 95 | 1.51 → 1.49 | 0 → 0    | 0.0008 → 0.0008 | 4.87 → 4.87    |
| /products                | 89 → 88 | 2.23 → 2.27 | 0 → 0    | 0.0000 → 0.0000 | 3.39 → 3.39    |
| /contact                 | 99 → 99 | 0.92 → 0.96 | 0 → 0    | 0.0000 → 0.0000 | 0.95 → 2.44    |
| /designs/living-room     | 96 → 96 | 1.37 → 1.33 | 0 → 0    | 0.0000 → 0.0000 | 2.63 → 2.63    |
| /designs/master-bedroom  | 94 → 94 | 1.62 → 1.60 | 0 → 0    | 0.0000 → 0.0000 | 2.82 → 2.82    |
| /designs/hotel-reception | 97 → 96 | 1.30 → 1.33 | 0 → 0    | 0.0000 → 0.0000 | 2.10 → 2.10    |

## Standard Next.js production reference

This reference checks that the retained Vercel/Next.js build still works. It does
not describe the Cloudflare image pipeline. Contact third-party challenge
transfers vary, and initial widget configuration differed as noted above.

### Mobile

| URL                      | Score     | LCP (s)     | TBT (ms) | CLS             |
| ------------------------ | --------- | ----------- | -------- | --------------- |
| /                        | 96 → 96   | 2.79 → 2.74 | 47 → 45  | 0.0000 → 0.0000 |
| /about                   | 95 → 100  | 2.88 → 1.74 | 57 → 47  | 0.0006 → 0.0006 |
| /products                | 100 → 100 | 1.70 → 1.67 | 55 → 48  | 0.0000 → 0.0000 |
| /contact                 | 100 → 100 | 1.51 → 1.51 | 39 → 41  | 0.0000 → 0.0000 |
| /designs/living-room     | 100 → 96  | 1.68 → 2.68 | 53 → 22  | 0.0000 → 0.0000 |
| /designs/master-bedroom  | 99 → 100  | 2.20 → 1.59 | 45 → 36  | 0.0000 → 0.0000 |
| /designs/hotel-reception | 100 → 96  | 1.59 → 2.79 | 44 → 22  | 0.0000 → 0.0000 |

### Desktop

| URL                      | Score     | LCP (s)     | TBT (ms) | CLS             |
| ------------------------ | --------- | ----------- | -------- | --------------- |
| /                        | 100 → 100 | 0.55 → 0.55 | 0 → 0    | 0.0000 → 0.0000 |
| /about                   | 100 → 100 | 0.64 → 0.58 | 0 → 0    | 0.0008 → 0.0008 |
| /products                | 100 → 100 | 0.73 → 0.70 | 0 → 0    | 0.0000 → 0.0000 |
| /contact                 | 100 → 100 | 0.35 → 0.36 | 0 → 0    | 0.0000 → 0.0000 |
| /designs/living-room     | 100 → 100 | 0.67 → 0.62 | 0 → 0    | 0.0000 → 0.0000 |
| /designs/master-bedroom  | 100 → 100 | 0.68 → 0.60 | 0 → 0    | 0.0000 → 0.0000 |
| /designs/hotel-reception | 100 → 100 | 0.64 → 0.57 | 0 → 0    | 0.0000 → 0.0000 |

## Findings and changes

| Pages                 | Finding and action                                                                                                                                                                                      | Verification                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| All                   | Static delivery is already the right low-cost scaling model. Hashed assets retain one-year immutable browser caching; HTML and unversioned images revalidate. Only the inquiry paths invoke a Function. | Published response headers, export routing, build output, all-page browser checks.                                                      |
| Home                  | Lossless images dominate transfer; no demonstrated main-thread bottleneck warranted a rewrite. All three hero scenes remain eagerly available, including direct selection.                              | Mobile/desktop Lighthouse, scrolling, scene controls, screenshots, reduced motion.                                                      |
| About                 | Large lossless portrait/gallery assets remain the main limit. The first image now uses eager loading and an explicit high fetch priority.                                                               | Repeated lab checks and unchanged viewport comparison. Compression deferred.                                                            |
| Products              | Large display imagery remains the main limit. The first image uses eager loading and high fetch priority; later images remain lazy.                                                                     | Lighthouse, scrolling, product dialog opening/Escape dismissal, mobile/desktop comparison.                                              |
| Contact               | The form's external verification work was starting before users reached it on mobile. Load it only as the form approaches the viewport; reserve widget height. Prioritize the main image.               | Verify no widget script before approaching the form, load on approach, and mocked successful/retried submissions without sending email. |
| All three design URLs | Preserve the existing preload strategy and magnification originals. Larger lossless images remain the main limit.                                                                                       | Direct entry, Lighthouse, scrolling, desktop magnifier, viewport comparisons, reduced motion.                                           |
| 404                   | No forced performance change.                                                                                                                                                                           | Missing URL returned HTTP 404 on mobile and desktop with normal and reduced motion.                                                     |

The contact widget's third-party payload is variable and can be substantial during
challenge retries. Deferral avoids this work before the form is approached; it
does not eliminate the cost when verification is needed. The app still requires
server-side verification before sending email. Tokens are renewed after attempts
while the email idempotency key remains tied to the inquiry fields.

All appearance, crop, source images, fonts, hero timing, scene transitions, and
reduced-motion behavior are preserved. The normal and Pages builds passed, along
with lint, formatting, Function types, and all 34 automated tests. Browser checks
covered every content URL at 390px and 1,440px widths with both motion settings,
plus menus, scrolling, scenes, product dialogs, magnification, and 404 responses.
The real Turnstile script was observed loading; successful submission and retry
behavior used a browser mock. A real completed challenge and email delivery were
not tested, and no verification emails were sent.

## Remaining work

- Trial display-image compression later, using the explicit
  [compression TODO](cloudflare-pages.md#performance-todo-evaluate-display-image-compression).
  High-quality compression is not pixel-identical. Preserve original HD files and
  compare texture, grain, transparency, and details before adopting it.
- Review Web Analytics field data after enough real visits. The Pages beacon is
  configured and present in published HTML; this review does not establish a
  field Core Web Vitals baseline.
- Before launch, use a separate production project tracking `main`, attach
  `artigiani.design`, activate its zone, and verify DNS, HTTPS, redirects, email,
  indexing, and real-user behavior. Stage remains `artigiani.pages.dev` tracking
  `development` and is non-indexable.
- Add the custom domain's free inquiry rate-limit rule once the domain is active.
  Zone WAF rules do not control Cloudflare-owned `pages.dev` hostnames.
