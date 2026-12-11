# Cloudflare Pages and inquiry email

Pages hosts a static Next.js export. A Pages Function at `/api/inquiry` sends
contact inquiries directly to Resend, without a scheduled job or application queue.
The existing `pnpm build` and Vercel staging configuration remain available.

## Git-connected project

Create an `artigiani` Pages project in the Cloudflare account registered
with `artigiani.tech@gmail.com` and connect it to `artigiani-ltd/artigiani`.
Configure automatic builds for these deployment branches:

- `development` is staging, available after a successful build at
  `https://development.artigiani.pages.dev`, with search indexing disabled.
- `main` is production, available after a successful build at
  `https://artigiani.pages.dev`. Its canonical site URL is
  `https://artigiani.design`; attaching that custom domain is a separate launch step.
- Automatic previews for feature branches are disabled. Work and test on feature
  branches, merge into `development` for staging, then promote reviewed changes
  to `main` for production.

Configure `RESEND_API_KEY`, `EMAIL_FROM`, and `EMAIL_TO` separately for Preview
and Production. Store the API key as an encrypted secret and verify an Artigiani
sender before launch. Never upload `.dev.vars` as a static asset.

Cloudflare runs `pnpm check:pages` at the repository root and publishes `out`
only after formatting, lint, both typechecks, endpoint tests, and the Pages build
succeed.
Both environments use Node.js 22 and pnpm 11.24.0. Staging sets
`SITE_URL=https://development.artigiani.pages.dev` and `SITE_INDEXABLE=false`;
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
   Variables and Secrets, separately for Production and Preview:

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
2. Set the production branch to `main`. Under preview branch controls, choose
   Custom branches and include only `development`, leaving exclusions empty.
   This makes `development` staging and `main` production, without automatic
   feature-branch previews. Continue working on feature branches and merge through
   review instead of pushing directly to `development`.
3. Use framework preset **None**, build command `pnpm check:pages`, repository root
   as the root directory, and output directory `out`. Install with
   `pnpm install --frozen-lockfile`, using Node.js 22 and the pnpm version in
   `package.json`. Enable Corepack in the build environment if needed.
4. Set build variables `SITE_URL=https://artigiani.design` and
   `SITE_INDEXABLE=true` for production. Use the preview origin and
   `SITE_INDEXABLE=false` for previews. These values are baked into metadata
   during the build; runtime changes do not regenerate static metadata.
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
deployment, authenticate Wrangler and use `pnpm deploy:pages` after building;
if your Pages project name differs, pass `--project-name=<name>`. Avoid the
dashboard's drag-and-drop static upload: it does not deploy this Function.

```sh
pnpm build:pages
pnpm preview:pages
```

Visit the local URL printed by Wrangler. `pnpm dev` and the existing Vercel
staging build do not run Pages Functions; use the Pages preview for submitting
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
15 seconds. Neither layer retries automatically. After an uncertain failure,
retrying unchanged fields in the same mounted form uses the same submission UUID;
Resend deduplicates matching requests for 24 hours. Editing fields creates a
new submission. Refreshing the page also creates a new submission, so retry
without refreshing when acceptance is uncertain.

Check Function logs for `inquiry_accepted`, message ID, and elapsed milliseconds.
Failures log a sanitized category and provider HTTP status where available;
message contents and API keys are not logged. Use the ID to inspect Resend's
delivery status. A normal API call should complete in seconds, but neither a
successful response nor a timeout proves inbox delivery. Receiving servers can
defer or reject email; no provider can guarantee immediate inbox placement.
Check spam folders, domain verification, sending limits, and recipient health
if delivery is slow. See [Resend delivery troubleshooting](https://resend.com/guides/email/users-never-got-login-code).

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
   the setup review, `artigiani.pages.dev/` returned 404; a successful production
   Pages deployment and a working homepage are launch prerequisites. Check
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
8. **Attach apex and www through Pages.** In Workers & Pages > artigiani >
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

The Pages build generates responsive lossless WebP images with Sharp, without
cropping or upscaling. It preserves originals and adds a source-resolution
variant; existing magnification continues using the HD original. Resizing for
smaller screens changes resolution, while lossless encoding adds no compression
loss. Lossless variants cost more storage and build time than lossy encoding.
Generated images are served as static files; no image service account is needed.
Content-addressed intermediates in ignored `.next/cache/pages-images/` avoid
encoding duplicate source files again. Keep Pages build caching enabled so its
Next.js `.next/cache` restore also reuses these intermediates on later builds.
The first build after moving the cache encodes images again; subsequent builds
report how many unique variants were reused or encoded. Source-content hashes
prevent reuse after image changes. Bump the encoder-version namespace whenever
changing encoding settings or the Sharp version so existing cached variants are
not reused with a different encoder.

### Caching without paid services

The generated `_headers` file gives content-hashed Next.js assets under
`/_next/static/*` and image derivatives under `/_images/_next/static/media/*`
`Cache-Control: public, max-age=31536000, immutable`. Browsers can reuse these
files without revalidation; changed content gets a different URL. Public image
derivatives under `/_images/images/*` keep `max-age=0, must-revalidate` because
their URLs do not contain a content hash. HTML retains Pages' revalidation
defaults so repeat visits can receive new deployments.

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
