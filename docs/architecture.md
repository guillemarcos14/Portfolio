# Architecture

The public code extends a captured Framer/React website instead of replacing its
runtime. Custom behavior lives in small browser scripts, while Python prepares a
static artifact and a dependency-free Node.js server previews it locally.

```mermaid
flowchart LR
  A[Authorized local reference kit] --> B[Python build]
  C[content: copy, translations, image map] --> B
  D[src: browser scripts, styles, icons] --> B
  E[Portfolio assets and optional local media] --> B
  B --> F[site: generated website]
  F --> G[Node.js local preview]
  F --> H[Cloudflare Pages package]
```

## Build responsibilities

`scripts/build.py` maps captured pages to directory routes, localizes links and
CMS strings, copies authored images and scripts, and adds `/about` and
`/portfolio/anonymizer` using the original window shell. The Spanish copy is
adapted in one substitution pass; serialized CMS byte offsets remain unchanged.

`src/language.js` exposes `window.portfolioI18n`, translates DOM text and
attributes, and persists the selected language in local storage. Browser scripts
observe dynamic navigation so their additions survive the original router.

The desktop folder reuses native window styling. Its links lead to the profile,
portfolio and contact pages. Startup audio is controlled separately to prevent
the original runtime and customization from playing duplicate sounds.

## Hosting detail: CMS byte reads

The runtime requests `.framercms?range=start-end,...` with inclusive byte ranges.
It expects concatenated bytes and status **200**. `server.mjs` supports this
locally; `scripts/pages-worker.mjs` provides it on Cloudflare Pages and validates
the ranges. Ordinary HTTP `Range` requests use **206** on the preview server.

Routes each have their own HTML entry. Replacing them with a generic SPA fallback
can break initial route selection. Trailing slashes are normalized before the
original router mounts.

## Boundaries

The template's generated class names, module names and CMS identifiers are
compatibility dependencies. An upstream change can invalidate the patches.
`reference/`, `site/` and optional local media are untracked; authored sources,
documentation and selected portfolio illustrations are versioned separately.
