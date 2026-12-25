# Home lab docs

The documentation for the home lab and its console: setup, the console's
screens, and every stack. Built with [Astro Starlight](https://starlight.astro.build).

Published at **https://homelab-abhinavrathore019.github.io/docs/**. A page at
`src/content/docs/<page>.md` is served at `…/docs/<page>/`, the same path it
had under the console's `/docs/`.

## Local development

```bash
npm install
npm run dev      # live preview
npm test         # guard: no literal lab port numbers in pages
npm run build    # static site in dist/; fails on a broken internal link
npm run preview  # serve the built site
```

## Writing pages

- Pages are Markdown under `src/content/docs/`. The sidebar is in `astro.config.mjs`.
- Link to another page with its full path, e.g. `/docs/setup/order/`.
- Name a port by its key (`SONARR_HOST_PORT`), showing its default next to it.
  A port the guard should accept otherwise goes in `test/allowedPorts.ts`,
  with its reason.
- Examples use `nas.example.ts.net` and `192.168.1.20`, never a real lab's names.

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`: the guard, the build
(with the link check), then GitHub Pages.

The repo's Pages source must be **GitHub Actions** (Settings, Pages, Build and
deployment; set once when the repo was created).
