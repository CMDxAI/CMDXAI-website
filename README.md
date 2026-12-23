# cmdx.ai website

Source for [cmdx.ai](https://cmdx.ai), the website of CMDX, an open source, multi-tenant learning management system (LMS) for organizations.

- Marketing pages: static HTML at the repo root (`index.html`, `features.html`, `why-cmdx.html`, `open-source.html`, `download.html`, `about.html`, `privacy.html`, `terms.html`), built with Vite. Each page is an entry in `vite.config.ts`.
- Documentation: Docusaurus site in `docs-site/`, served at [cmdx.ai/docs](https://cmdx.ai/docs/).
- Static files (robots.txt, sitemap.xml, llms.txt, images): `public/`.

## Run locally

Requires Node.js 20.

```sh
npm ci
npm run dev      # http://localhost:3000
npm run check    # Biome lint and format check
npm run build    # output in dist/
```

Docs:

```sh
cd docs-site && npm ci && npm run build
```

## Deploy

Pull requests go into `dev`, which deploys to devsite.cmdx.ai. Merging `dev` into `main` deploys cmdx.ai.
