# Deployment

The live portfolio is [guillemarcos.com](https://guillemarcos.com), hosted on
Cloudflare Pages. Publishing this source repository does not redeploy the website.

1. Complete the local setup in [development.md](development.md), supply the reference kit and any authorized media, and run `npm run build`.
2. Preview the generated site with `npm start` and review desktop/mobile navigation and both languages.
3. Run `npm run package:pages` to create `output/pages-deploy/`. To prepare a second artifact, run `python scripts/prepare-pages.py --output pages-review-2`; existing output is never overwritten.
4. Upload that artifact through the Cloudflare Pages deployment flow for your own project.

Upload only the prepared artifact. It includes `_worker.js`, `_routes.json` and
`404.html`. Do not upload the repository root or replace all routes with an SPA
fallback. The worker handles the CMS byte-query behavior documented in
[architecture.md](architecture.md).

The script validates the artifact's file count and individual file sizes. There
is no automatic deployment, account credential, DNS setting or API token in this
repository. Review your permissions for the template and all media before
distributing a deployment artifact.
