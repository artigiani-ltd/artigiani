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

## Images and verification

The Pages build generates responsive lossless WebP images with Sharp, without
cropping or upscaling. It preserves originals and adds a source-resolution
variant; existing magnification continues using the HD original. Resizing for
smaller screens changes resolution, while lossless encoding adds no compression
loss. Lossless variants cost more storage and build time than lossy encoding.
Generated images are served as static files; no image service account is needed.
Content-addressed intermediates in ignored `.cache/pages-images/` avoid encoding
duplicate source files again. They can be cached between CI builds.

Run `pnpm check` for formatting, lint, both typechecks, endpoint tests, and both
builds. In Wrangler preview, verify direct visits to `/contact` and design pages,
the 404 page, sitemap/robots, mobile and desktop image sharpness, magnification,
keyboard submission, pending state, and recoverable failures. After credentials
are configured, send a real inquiry, record API and Gmail arrival times, and
confirm that replying addresses the visitor. Local automated tests mock Resend
and never send mail.
