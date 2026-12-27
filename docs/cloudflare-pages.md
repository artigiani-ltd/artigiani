# Cloudflare Pages and inquiry email

Pages hosts a static Next.js export. A Pages Function at `/api/inquiry` sends
contact inquiries directly to Resend, without a scheduled job or application queue.
The standard `pnpm build` remains available for local production checks.

## Git-connected project

Create an `artigiani` Pages project in the Cloudflare account registered
with `artigiani.tech@gmail.com` and connect it to `artigiani-ltd/artigiani`.
The `artigiani` project is staging, even though Cloudflare calls its stable
deployment environment **Production**:

- Set its production branch to `development`, served at
  `https://artigiani.pages.dev`, with search indexing disabled.
- Automatic previews are disabled. Work and test on feature
  branches, merge into `development` for staging, then promote reviewed changes
  to `main` for production in a separate Pages project before launch.
- Reserve `artigiani.design` for that separate production project tracking `main`.
  Attaching it to the staging project would expose staging updates to visitors.

Configure `RESEND_API_KEY`, `EMAIL_FROM`, and `EMAIL_TO` in staging's Cloudflare
Production environment. Store the API key as an encrypted secret and verify an Artigiani
sender before launch. Never upload `.dev.vars` as a static asset.

Cloudflare runs `pnpm check:pages` at the repository root and publishes `out`
only after formatting, lint, both typechecks, endpoint tests, and the Pages build
succeed.
Both environments use Node.js 22 and pnpm 11.24.0. Staging sets
`SITE_URL=https://artigiani.pages.dev` and `SITE_INDEXABLE=false`;
production sets `SITE_URL=https://artigiani.design` and `SITE_INDEXABLE=true`.

For an explicitly requested manual staging deployment, build with staging's
`SITE_URL` and `SITE_INDEXABLE=false`, then run:

```sh
pnpm exec wrangler pages deploy out --project-name artigiani --branch development --commit-dirty=true
```

The active Wrangler configuration names `artigiani`. A local configuration file
does not create the remote Pages project or connect its Git repository.

## Create Resend and test delivery

1. Create and verify a Resend account using `artigiani.tech@gmail.com`.
2. Create a **sending access** API key in Resend. Keep the key server-side.
3. Configure these runtime variables in Cloudflare Pages under Settings →
   Variables and Secrets, in the staging project's Production environment:

   | Variable         | Initial testing value                          |
   | ---------------- | ---------------------------------------------- |
   | `RESEND_API_KEY` | Your API key; configure as an encrypted secret |
   | `EMAIL_FROM`     | `Artigiani <onboarding@resend.dev>`            |
   | `EMAIL_TO`       | `artigiani.tech@gmail.com`                     |

The shared `resend.dev` sender is for testing and only sends to the address
associated with your Resend account. Do not use Gmail as the sender: you cannot
verify ownership of `gmail.com`. The visitor's email is set as `Reply-To` so
replying to an inquiry addresses the visitor.

For local testing, copy `.dev.vars.example` to `.dev.vars`, replace the key,
then run the Pages preview below. `.dev.vars` is ignored by Git. Never prefix
these variables with `NEXT_PUBLIC_` or place keys in the Wrangler configuration.

## Git integration settings

1. Create a new Pages project connected to `artigiani-ltd/artigiani`. Authorize
   Cloudflare with your personal GitHub user and install its GitHub App on the
   `artigiani-ltd` organization, selecting only this repository. The Cloudflare
   account remains registered with `artigiani.tech@gmail.com`; the login emails
   do not need to match.
2. Set the production branch to `development` and disable preview deployments.
   This serves staging at `artigiani.pages.dev`. Set up a separate project tracking
   `main` for `artigiani.design` before launch. Continue working on feature branches and merge through
   review instead of pushing directly to `development`.
3. Use framework preset **None**, build command `pnpm check:pages`, repository root
   as the root directory, and output directory `out`. Install with
   `pnpm install --frozen-lockfile`, using Node.js 22 and the pnpm version in
   `package.json`. Enable Corepack in the build environment if needed.
4. In the staging project's Production environment, store
   `SITE_URL=https://artigiani.pages.dev`, `SITE_INDEXABLE=false` and
   `NEXT_PUBLIC_TURNSTILE_SITE_KEY` as encrypted variables. The Git build
   replaces dashboard plaintext variables with the variables in `wrangler.jsonc`.
   These three values are public in the generated site. Rebuild after changes
   and verify the live robots directives and contact widget.
5. Set the runtime email variables above and redeploy after changing bindings.
   `wrangler.jsonc` defines the Pages output and runtime compatibility date.
6. Configure the custom domain, HTTPS, and canonical HTTP/www redirects in
   Cloudflare. No production DNS, account, or deployment changes are made by
   installing or building this repository.

Both staging and production can use the Free plan. Their builds share the
account's 500-build monthly allowance and single concurrent build slot. Both
environments also share account-level Function quotas; Resend has its own email
quota. See [Pages limits](https://developers.cloudflare.com/pages/platform/limits/).

Configure the Git-connected project and branch controls remotely. The Pages
build scripts must still reach `development` and then `main` through the normal
review and merge flow before those branches can build this export. A configured
Git connection does not mean the current local changes have been published.

Pages Git integration includes the root `functions/` directory. For CLI
deployment, authenticate Wrangler and use the explicit staging command above after building;
if your Pages project name differs, pass `--project-name=<name>`. Avoid the
dashboard's drag-and-drop static upload: it does not deploy this Function.

```sh
pnpm build:pages
pnpm preview:pages
```

Visit the local URL printed by Wrangler. `pnpm dev` and `pnpm start`
do not run Pages Functions; use the Pages preview for submitting
inquiries. Without credentials, the endpoint returns a clear unavailable error.

## Verify an Artigiani sender before launch

1. Add `notifications.artigiani.design` as a sending domain in Resend. Choose
   a sending region appropriate for your audience.
2. Copy Resend's exact DKIM and sending SPF/MX records into Cloudflare DNS.
   Keep mail-related records DNS-only. Do not replace your existing root-domain
   MX records or add a second SPF record at an existing hostname.
3. Wait for Resend to report the domain as verified. DNS propagation is a setup
   delay; it is not a delay applied to individual form submissions.
4. Review existing DMARC and configure an appropriate policy for the sending
   domain, starting with monitoring where needed. Preserve existing mail-provider
   records. Use Resend's domain instructions as the source of record values.
5. Change `EMAIL_FROM` to
   `Artigiani <inquiries@notifications.artigiani.design>` and redeploy. Keep
   `EMAIL_TO=artigiani.tech@gmail.com` until a production recipient is chosen.

See [Resend domain setup](https://resend.com/docs/dashboard/domains/introduction)
and [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/).

## Sending behavior and troubleshooting

The endpoint validates all fields, rejects cross-origin requests and filled
honeypots, and limits bodies to 32 KiB. The recipient and sender come exclusively
from runtime configuration. It returns success only when Resend supplies a
message ID. It does not send an acknowledgment to the visitor.

Resend requests have a 10-second deadline. The browser stops waiting after
20 seconds, allowing for Turnstile's separate 5-second validation deadline.
Neither layer retries automatically. After an uncertain failure,
retrying unchanged fields in the same mounted form uses the same submission UUID;
Resend deduplicates matching requests for 24 hours. Editing fields creates a
new submission. Refreshing the page also creates a new submission, so retry
without refreshing when acceptance is uncertain.

Check Function logs for `inquiry_accepted`, the message ID, `verificationMs`
for Turnstile and `elapsedMs` for Resend. Successful submissions also expose
these durations in the browser's Network panel under `Server-Timing`.
Failures log a sanitized category and provider HTTP status where available;
message contents and API keys are not logged. Use the ID to inspect Resend's
delivery status. A normal API call should complete in seconds, but neither a
successful response nor a timeout proves inbox delivery. Receiving servers can
defer or reject email; no provider can guarantee immediate inbox placement.
Check spam folders, domain verification, sending limits, and recipient health
if delivery is slow. See [Resend delivery troubleshooting](https://resend.com/guides/email/users-never-got-login-code).

## Inquiry protection and performance monitoring

Create a managed Turnstile widget allowing `artigiani.pages.dev` (including its
deployment subdomains) and `artigiani.design`. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
before building and `TURNSTILE_SECRET_KEY` as an encrypted runtime secret. The
public site key is safe for browsers; the secret must never use `NEXT_PUBLIC_`.
Contact pages preconnect to Turnstile and start loading the widget during
hydration. The form reserves its height to avoid a layout jump, requires verification,
and gets a fresh token after every submission attempt. The Function validates
the token, hostname, and `inquiry` action before sending email. Failed or
unavailable verification never sends an email. Cloudflare Pages builds and
indexable exports fail if the public site key is missing.

Keep local keys in ignored `.dev.vars`. `pnpm build:pages` reads only
`NEXT_PUBLIC_TURNSTILE_SITE_KEY` from that file when the build environment has not
already supplied it; the other values remain runtime secrets used by Wrangler.
An actual widget must allow your local hostname to work in a local browser.
`pnpm dev` does not load `.dev.vars` or run Pages Functions; use the Pages build
and preview commands for local form checks. Endpoint tests mock verification
and Resend without sending mail, including strict hostname and action checks.

Enable free Web Analytics through the Pages project's `build_config`
`web_analytics_tag` and `web_analytics_token`; redeploy to inject the beacon.
Use visitor performance data before buying infrastructure upgrades. Review the
beacon in deployed HTML rather than assuming configuration alone enables collection.

Zone-level WAF rules do not protect Cloudflare-owned `pages.dev` hostnames. At
production launch, add the Free plan's rate-limit rule for `/api/inquiry` and
`/api/inquiry/` on the active custom domain; Turnstile also protects submissions
made directly to Pages URLs. Keep normal static browsing outside the rule.

`artigiani.design` being **Pending Nameserver Update** does not affect staging.
The zone's proxy/security configuration only becomes effective after activation.
A Free zone that remains pending for 28 days can be automatically deleted. Keep
the existing authoritative DNS and website working until the planned launch;
then verify all existing DNS and email records before changing nameservers.

References: [Turnstile](https://developers.cloudflare.com/turnstile/),
[Web Analytics on Pages](https://developers.cloudflare.com/pages/how-to/web-analytics/),
[rate limiting](https://developers.cloudflare.com/waf/rate-limiting-rules/), and
[zone status](https://developers.cloudflare.com/dns/zone-setups/reference/domain-status/).

## Move artigiani.design to this app

This checklist replaces the old website with this app. It does not import or
optimize the WordPress application, transfer the domain registration, or change
DNS automatically. Schedule the actual switch separately after staging and
production are ready.

1. **Back up the old website and DNS.** Ask the current site owner or hosting
   provider for an offline content/database and uploads backup, plus a complete
   export of authoritative DNS records. Keep backups outside this repository.
   Keep old hosting and email services running through the transition. Collect
   public URLs from the old sitemap and navigation before replacing the site.
2. **Review content and URL mapping.** Compare old text, images, downloads, and
   pages with this app. Mark each URL as already represented, needing approved
   content copied into an existing page, redirecting to an equivalent page, or
   intentionally retired. Have the owner approve missing content and confirm
   requirements before adding pages or models. Use original media files when
   available and confirm permission to reuse them.
3. **Implement approved redirects.** Add exact legacy path mappings to
   `public/_redirects` using `301` redirects to equivalent app paths. The Pages
   build copies that file into `out`. Keep existing paths that still work; do
   not redirect every missing page to the homepage. Check for loops, unnecessary
   chains, and collisions with current pages or `/api/inquiry`. Retired content
   without an equivalent page should continue to return a real 404. Query-based
   legacy URLs need separate handling because `_redirects` cannot match query
   parameters; record any such URLs for an explicit zone Redirect Rule.
4. **Make production ready before changing website DNS.** Follow the feature
   branch review, `development` staging, and `main` production merge flow. At
   launch, create the separate production Pages project tracking `main`; a
   successful production deployment and a working homepage are prerequisites. Check
   direct entry and navigation across all exported pages. Confirm production
   `SITE_URL=https://artigiani.design`, `SITE_INDEXABLE=true`, canonical metadata,
   sitemap URLs, and working 404 responses. Configure and test production
   inquiry variables with a verified sender. Keep staging non-indexable.
5. **Prepare DNS without disrupting email.** Compare the imported Cloudflare
   records with the authoritative DNS export, including A/AAAA, CNAME, MX, TXT,
   CAA, and service records. Preserve mail-provider MX, SPF, DKIM, DMARC, and
   verification records. SMTP/IMAP/POP hostnames and MX targets must be DNS-only;
   several imported mail hostnames were proxied during the review. If an MX
   target uses the website's apex hostname, coordinate a separate mail hostname
   with the mail provider before replacing the apex website record. Do not
   assume that moving the website also moves mailboxes or cancels old hosting.
6. **Plan DNSSEC and rollback.** Save the old website record values and TTLs.
   Where possible, lower the existing website-record TTL at least one old TTL
   before cutover. If DNSSEC is enabled, follow the registrar/provider's migration
   procedure: remove the old DS delegation and allow its TTL to expire before
   changing nameservers, then enable Cloudflare DNSSEC and publish its new DS
   after the new delegation works. Never leave the old DS pointing to a new
   signing provider. Keep access to both DNS providers and the old origin.
7. **Activate the Cloudflare zone at the scheduled launch.** The setup review
   found the zone pending, with the old provider still authoritative. Confirm
   the nameservers currently assigned by Cloudflare and set those exact values
   at the existing registrar. The apex Pages domain must use Cloudflare DNS in
   the same account as this Pages project; transferring registrars is unnecessary.
   Wait for the zone to become active and check resolution using independent
   resolvers. Existing website records can continue serving the old site until
   the Pages cutover; preserve those records until ready to replace them.
8. **Attach apex and www through Pages.** In Workers & Pages > the production project >
   Custom domains, set up `artigiani.design` and `www.artigiani.design`. Resolve
   conflicting website A/AAAA/CNAME records when replacing them with the Pages
   targets; leave email records intact. Do not only create a CNAME without
   associating the hostname in Pages. Wait for domain activation and valid HTTPS
   on both hostnames; check restrictive CAA records if certificate issuance fails.
9. **Apply canonical redirects.** Use a zone Redirect Rule for GET/HEAD requests
   on HTTP or `www`, with a permanent redirect to `https://artigiani.design`,
   preserving the path and query string in a single hop. Do not depend on Pages
   `_redirects` for host-based redirects. All app links and form submissions must
   already use the canonical HTTPS origin; do not redirect inquiry POST requests.
   Avoid overlapping redirect rules. Leave the staging hostname separate and
   non-indexable. Check that zone rules do not override Pages' cache policy.
10. **Verify launch and retain rollback.** Test apex/www and HTTP/HTTPS, every
    mapped legacy URL, all app pages, image magnification, downloads, mobile
    navigation, sitemap, robots, and real 404s. Submit an owner-approved inquiry
    and verify receipt and Reply-To. Test existing mailbox sending and receiving
    separately. Check DNSSEC validation if enabled, certificates, cache headers,
    and Function errors. Keep old hosting until DNS caches have expired and
    post-launch checks pass. If needed, remove new website redirect rules and
    restore saved website DNS records to the old origin while retaining mail
    records; DNS caches mean rollback is not instantaneous. Verify the old origin
    certificate and compatible proxy settings as part of rollback preparation.

After launch, submit the canonical sitemap through the site's existing search
console account and monitor indexing and missing URLs. The domain is unchanged,
so a search-engine domain-change request is unnecessary. Only retire old hosting
after confirming no mailboxes, downloads, or other services still depend on it.

References: [Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/),
[Pages redirects](https://developers.cloudflare.com/pages/configuration/redirects/),
and [DNSSEC migration](https://developers.cloudflare.com/dns/dnssec/).

## Images and verification

The Pages build uses Sharp to generate responsive WebP images without cropping
or upscaling. It uses quality 90 for opaque images and lossless encoding for
images with an alpha channel. Exported originals remain available at their
original URLs for magnification and downloads.
Generated images are served as static files; no image service account is needed.
Content-addressed intermediates in ignored `.next/cache/pages-images/` avoid
encoding duplicate source files again. Keep Pages build caching enabled so its
Next.js `.next/cache` restore also reuses these intermediates on later builds.
The first build after moving the cache encodes images again; subsequent builds
report how many unique variants were reused or encoded. Source-content hashes
prevent reuse after image changes. Bump `pagesImageVersion` in
`src/app/pages-image-path.mjs` whenever changing encoding settings or the Sharp
version. The same version controls derivative URLs, their cache headers, and the
build cache.

### Caching without paid services

The generated `_headers` file gives content-hashed Next.js assets under
`/_next/static/*` and image derivatives under
`/_images/webp-v3/_next/static/media/*` a one-year immutable cache policy.
Changes to a source file or the encoder version produce a different derivative
URL. Public image derivatives under `/_images/webp-v3/images/*` use
`max-age=0, must-revalidate` because their URLs omit the source-content hash.
HTML retains Pages' revalidation defaults so repeat visits can receive new
deployments.

Keep Pages' built-in edge caching rather than adding a blanket Cache Everything
rule or overriding HTML browser TTLs. Additional zone caching can serve stale
content after deployment or interfere with redirects and Functions. Pages enables
Early Hints automatically, independently of the zone-level toggle. HTTP/2,
HTTP/3, Brotli, and TLS 1.3 were already enabled in the pending domain's zone
during the setup review; sample deployed Pages CSS also used Brotli. Zone
settings do not configure the project's `pages.dev` hostname.

Only `/api/inquiry` and `/api/inquiry/` invoke a Function; static pages and assets
remain outside Function routing. Inquiry responses remain `no-store`. Static
requests that do not invoke Functions are free on Pages. No paid image service,
additional Worker, or subscription is required for these changes. The zone's
Free plan does not establish the account's total bill; billing access was not
available during the review.

See [Pages caching](https://developers.cloudflare.com/pages/configuration/serving-pages/),
[build caching](https://developers.cloudflare.com/pages/configuration/build-caching/),
[Early Hints](https://developers.cloudflare.com/pages/configuration/early-hints/),
and [Functions pricing](https://developers.cloudflare.com/pages/functions/pricing/).

### Display-image compression

The 750px About wood-grain image went from 445,298 to 81,310 bytes (82% smaller).
The 1920px Living Room image went from 1,798,712 to 361,704 bytes (80% smaller).
Side-by-side crops at mobile and desktop image widths retained visible grain,
texture, and fine edges. The sampled transparent hero variants were byte-identical
to the lossless baseline. Full-resolution originals are still used for desktop
magnification.

Lighthouse 13.8.0 ran against both local Pages exports in Chromium 160, with
fresh browser profiles and the default simulated mobile and desktop presets.
The mobile viewport was 412×823 at DPR 1.75, and the desktop viewport was
1350×940 at DPR 1. Both exports used the same local static server configuration.
The Cloudflare analytics and Turnstile endpoints were blocked. Image transfer
counts the response bodies of generated WebP assets. CLS was 0 in every run
shown below. These measurements describe local lab runs.

#### Mobile

| URL                        | Score   | LCP (s)     | TBT (ms) | WebP transfer (KiB) |
| -------------------------- | ------- | ----------- | -------- | ------------------- |
| `/`                        | 74 → 72 | 7.28 → 7.43 | 13 → 25  | 3092 → 987          |
| `/about`                   | 74 → 91 | 7.73 → 3.31 | 22 → 12  | 2272 → 546          |
| `/products`                | 69 → 80 | 8.56 → 4.14 | 20 → 29  | 3500 → 781          |
| `/contact`                 | 78 → 97 | 6.23 → 2.48 | 4 → 8    | 322 → 59            |
| `/designs/living-room`     | 76 → 94 | 7.21 → 2.94 | 23 → 11  | 1529 → 314          |
| `/designs/master-bedroom`  | 76 → 95 | 7.35 → 2.93 | 14 → 17  | 1480 → 268          |
| `/designs/hotel-reception` | 76 → 94 | 7.20 → 3.08 | 14 → 17  | 1384 → 266          |

#### Desktop

| URL                        | Score    | LCP (s)     | TBT (ms) | WebP transfer (KiB) |
| -------------------------- | -------- | ----------- | -------- | ------------------- |
| `/`                        | 97 → 92  | 1.21 → 1.89 | 0 → 0    | 4630 → 1526         |
| `/about`                   | 86 → 99  | 2.57 → 1.03 | 0 → 0    | 3628 → 872          |
| `/products`                | 81 → 93  | 3.40 → 1.70 | 0 → 0    | 4203 → 836          |
| `/contact`                 | 98 → 100 | 1.16 → 0.53 | 0 → 0    | 322 → 59            |
| `/designs/living-room`     | 90 → 99  | 2.07 → 1.03 | 0 → 0    | 2279 → 492          |
| `/designs/master-bedroom`  | 87 → 98  | 2.53 → 1.13 | 0 → 0    | 3001 → 608          |
| `/designs/hotel-reception` | 95 → 99  | 1.50 → 0.99 | 0 → 0    | 1738 → 449          |

WebP transfer fell by 67–82% across the two viewports. The homepage transferred
roughly two-thirds fewer image bytes. Its mobile LCP was slower in both pairs
(7.28 → 7.43 s and 7.28 → 8.07 s). The desktop rerun measured 1.89 s for both
exports.

Browser checks covered all seven pages at both viewport sizes with normal and
reduced motion, including hero scene selection, the product dialog, and desktop
magnification. The export kept 384 original files and the catalogue PDF
byte-identical. All 1,771 derivative URLs referenced by the exported pages
resolved. Local Wrangler preview served immutable imported derivatives and
revalidating public derivatives.

### Check cache behavior

1. Run the production and Pages builds below sequentially. Record the Pages
   build duration and its image-cache reuse/encoding counts, then repeat the
   Pages build with unchanged images. Confirm the second build reuses variants.
   Repeat this comparison on staging to confirm Cloudflare actually restores
   `.next/cache`; local reuse alone does not verify remote restoration.
2. In Wrangler preview, inspect CSS, JavaScript, fonts, and hashed image
   derivatives for the one-year immutable header. Confirm HTML and unversioned
   images revalidate and `/api/inquiry` responses have `no-store`.
3. In a browser with caching enabled, compare first and repeat visits under the
   same network and device conditions. Record transferred bytes, network
   requests, and timings; immutable assets should be reused from browser cache.
   Do not interpret browser revalidation headers as an edge-cache miss.
4. Check every exported page by direct entry and internal navigation, including
   valid design URLs. Check images, downloads, the 404 page, sitemap, and robots.
   After deployment, repeat the header and navigation checks on staging and
   verify that changing content produces fresh HTML and changed hashed URLs.

Run `pnpm check` for formatting, lint, both typechecks, endpoint tests, and both
builds. In Wrangler preview, verify direct visits to `/contact` and design pages,
the 404 page, sitemap/robots, mobile and desktop image sharpness, magnification,
keyboard submission, pending state, and recoverable failures. After credentials
are configured, send a real inquiry, record API and Gmail arrival times, and
confirm that replying addresses the visitor. Local automated tests mock Resend
and never send mail.
