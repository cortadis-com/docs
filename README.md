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

## Deploy: Cloudflare Pages

`.github/workflows/deploy.yml` checks, builds and deploys to the Pages project `cortadis-docs`:

| Branch | Pages | Domain |
|---|---|---|
| `main` | production | https://docs.cortadis.com |
| `dev` | branch alias `dev.cortadis-docs.pages.dev` | https://docs.cortadis.dev |
| a PR | `pr-<number>.cortadis-docs.pages.dev` | commented on the PR |

Without the secrets it still checks and builds, and skips the deploy with a notice.

### Setup, once

1. **Secrets** (repo Settings > Secrets and variables > Actions):
   - `CLOUDFLARE_API_TOKEN`: a token with *Account > Cloudflare Pages > Edit*.
   - `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account that holds the `cortadis.com` and
     `cortadis.dev` zones.
2. **Run the workflow once on `main`** (push or *Run workflow*). It creates the project
   `cortadis-docs` with production branch `main`.
3. **docs.cortadis.com**: Workers & Pages > cortadis-docs > Custom domains > *Set up a
   custom domain* > `docs.cortadis.com`. With the zone on Cloudflare, it adds the record:

   | Zone | Type | Name | Target | Proxy |
   |---|---|---|---|---|
   | cortadis.com | CNAME | `docs` | `cortadis-docs.pages.dev` | Proxied |

4. **docs.cortadis.dev**: Custom domains > *Set up a custom domain* > `docs.cortadis.dev`,
   then in the `cortadis.dev` zone edit the record it created so it serves the `dev` branch:

   | Zone | Type | Name | Target | Proxy |
   |---|---|---|---|---|
   | cortadis.dev | CNAME | `docs` | `dev.cortadis-docs.pages.dev` | Proxied |

   (Pages serves a custom domain from production unless its CNAME points at a branch alias.)
5. Optional: Settings > Builds > turn off Pages' own Git builds; this workflow deploys.
