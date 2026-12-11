# Deployments

Cloudflare Pages hosts staging at `https://artigiani.pages.dev`. Its Git
integration tracks `development`, with automatic preview deployments disabled.
Work and test on a feature branch, then merge through review. Do not push changes
directly to `development`.

Before launch, use a separate Pages project tracking `main` for
`https://artigiani.design`, keeping staging and production independent. See
[Pages and Resend setup](cloudflare-pages.md) for Git integration, build settings,
environment variables, runtime credentials, and local preview instructions.

## Quality checks

GitHub Actions runs `pnpm check` on pushes, pull requests, and merge groups.
Cloudflare Pages runs `pnpm check:pages` and publishes `out` only after formatting,
lint, both typechecks, endpoint tests, and the Pages build succeed.

Use Node.js 22 and the pnpm version declared in `package.json`. Install with
`pnpm install --frozen-lockfile`. The standard `pnpm build` remains available for
local production checks; hosted deployments use the static Pages export.

## Environment variables and credentials

Staging builds use `SITE_URL=https://artigiani.pages.dev` and
`SITE_INDEXABLE=false`. Production builds use
`SITE_URL=https://artigiani.design` and `SITE_INDEXABLE=true`.

Configure email and Turnstile runtime credentials in Cloudflare Pages as described
in the setup guide. Keep secrets out of Git and never prefix them with
`NEXT_PUBLIC_`, which makes them available to browsers. Local Pages credentials
belong in the ignored `.dev.vars` file.

Remote Git integration, branch controls, environment variables, and credentials
must be configured in Cloudflare; repository changes alone do not set them up.
