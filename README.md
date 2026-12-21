# Cortadis Docs

The Cortadis documentation: guides, the developer docs and the REST API reference. A
SvelteKit app, fully prerendered with `adapter-static`, in the same look as cortadis.com
through [`@cortadis/ui`](https://github.com/cortadis-com/cortadis/tree/dev/packages/ui).

Split from `cortadis-com/cortadis` (`site/`) with its history.

```sh
pnpm install
pnpm dev        # http://localhost:5173/docs
pnpm check
pnpm build      # writes build/; fails on any broken internal link
```

Pages live under `/docs`, as they did on cortadis.com, and `/` redirects there. Links to the
rest of the site (Home, Pricing, the waitlist, legal) go to https://cortadis.com.

## @cortadis/ui

<!-- TODO: once @cortadis/ui is on npm, replace the vendored tarball:
     pnpm add @cortadis/ui@0.1.x && rm -r vendor
     (ui-publish.yml in cortadis-com/cortadis publishes 0.1.0 first, then patch bumps). -->
Until `@cortadis/ui` is published, `package.json` installs it from `vendor/cortadis-ui-0.1.0.tgz`
(`pnpm pack` of `packages/ui` in cortadis-com/cortadis). Once npm has it, pin
`"@cortadis/ui": "^0.1.0"` (or the exact version published) and delete `vendor/`.

## Schemas

The REST reference renders from `schemas/openapi.json`, a copy of the
[cortadis-com/schemas](https://github.com/cortadis-com/schemas) tag in `SCHEMAS_VERSION`.

- `scripts/sync-schemas` re-downloads the pinned tag; `scripts/sync-schemas v0.2.0` pins a new one.
- `.github/workflows/schemas-bump.yml` does that on a `schemas-released` dispatch (or by hand)
  and opens a PR against `dev`.

## Deploy

The docs run as two static-asset Workers on Cloudflare, set up in `wrangler.toml`:

| Branch | Worker | URL |
| --- | --- | --- |
| `main` | `cortadis-docs` | https://docs.cortadis.com |
| `dev` | `cortadis-docs-staging` | https://docs.cortadis.dev |

`.github/workflows/deploy.yml` checks and builds every push and PR, and deploys pushes to `main` and `dev`. PRs only build. The custom domains are declared in `wrangler.toml`, and Cloudflare keeps their DNS records.

CI needs two secrets on this repo:

- `CLOUDFLARE_API_TOKEN`: a token with Account > Workers Scripts: Edit, and Zone > Workers Routes: Edit on `cortadis.com` and `cortadis.dev`.
- `CLOUDFLARE_ACCOUNT_ID`: `fb924e64ad681086bb5e769f62752f68`.

Without them the workflow still checks and builds, and skips the deploy.

To deploy by hand: `pnpm build`, then `npx wrangler deploy` (production) or `npx wrangler deploy --env staging`.
