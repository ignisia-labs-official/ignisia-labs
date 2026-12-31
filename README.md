# Ignisia Labs

The one-page website for Ignisia Labs, a small software studio.

Tagline: From the first spark to a finished tool.

Two products are live:

- [Docket](https://docket.ameeksinghv.workers.dev): booking and client payments for small businesses.
- [Prepd](https://go-prepd.vercel.app): a free meal planner with pantry tracking and an offline mode.

## Stack

- Astro 7 with TypeScript, built as a static site with no server adapter.
- Plain CSS. No UI framework, no client-side JavaScript, no tracking scripts.
- Manrope variable font, self-hosted from `public/fonts/`. Licensed under the SIL Open Font License 1.1; see `public/fonts/Manrope-LICENSE.txt`.
- Playwright for a small browser test suite.

`npm run build` writes plain HTML, CSS and static assets to `dist/`. Cloudflare Pages can serve that folder directly.

## Run locally

Requires Node.js 22.23.4 or newer. The included `.nvmrc` selects Node 22. Top-level dependency versions are pinned in `package.json`.

```sh
npm install
npm run dev
```

The dev server prints its local address.

## Checks

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

`npm test` runs a production build first. Playwright then starts `astro preview` and checks the built page in Chromium at 360, 768 and 1440 px. It checks for console errors, failed requests, horizontal overflow, the page copy, links, metadata and required static files.

To save full-page screenshots in the git-ignored `screenshots/` folder:

```sh
CAPTURE_SCREENSHOTS=1 npm test
```

## Edit content

All copy that is likely to change is in [`src/content/site.ts`](src/content/site.ts).

- **Contact address:** change the `site.contact` line. It is rendered in the Contact section and the footer from this one value. The current text, `contact@ignisia.labs (placeholder)`, is a placeholder and not a working inbox. It is plain text, not a `mailto:` link.
- **Products:** edit the `products` list to change a name, description, link or the button target.
- **Studio URL:** `SITE_URL` is set to `https://ignisia-labs.pages.dev`, the default Cloudflare Pages address for this project name. Change it if the final address is different, then run `npm run build`. Canonical, Open Graph, Twitter, JSON-LD, `robots.txt` and `sitemap.xml` all use this value.
- **What we make:** edit the `principles` list.

## Brand assets

The supplied files are kept unchanged in `public/brand/`:

- `logo-full.svg`: full wordmark, used in the header.
- `mark.svg`: small mark, used in the hero and footer.

Icons and the 1200x630 Open Graph image are generated from those files by `scripts/generate-assets.mjs`:

```sh
npm run assets
```

That command needs Chromium for Playwright, so run `npx playwright install chromium` once first. Generated files:

- `public/favicon.ico`
- `public/favicon.svg`
- `public/favicon-32x32.png`
- `public/apple-touch-icon.png`
- `public/og-image.png`

## Deploy to Cloudflare Pages

No environment variables, backend, database or Functions are needed.

### Option A: Connect the Git repository

1. In the Cloudflare dashboard, open **Workers & Pages**, choose **Create**, then **Pages**, then **Connect to Git**.
2. Select `singhameek/ignisia-labs` and the `main` branch.
3. Use these build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: 22 (the `.nvmrc` file requests this automatically)
4. Save and deploy.

Every push to `main` will then produce a new deployment.

### Option B: Upload a build directly

```sh
npm run build
npx wrangler pages deploy dist --project-name ignisia-labs
```

Wrangler will ask you to sign in to Cloudflare. If the Pages project does not exist yet, let Wrangler create it with the name `ignisia-labs`.

No custom domain is configured in this repository.

## Project layout

```text
public/
  brand/              original logo SVGs
  fonts/              self-hosted Manrope and its license
  favicon*, apple-touch-icon.png, og-image.png
scripts/
  generate-assets.mjs regenerates icons and the OG image
src/
  content/site.ts     copy, links, contact placeholder, site URL
  layouts/BaseLayout.astro  head tags, metadata, JSON-LD
  pages/index.astro   the page
  pages/robots.txt.ts
  pages/sitemap.xml.ts
  styles/global.css   design tokens and responsive styles
tests/
  site.spec.ts        Playwright checks
```
