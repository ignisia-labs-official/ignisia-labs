# Ignisia Labs

The website for Ignisia Labs, a small software studio.

Tagline: From the first spark to a finished tool.

Two products are live:

- [Docket](https://docket.ameeksinghv.workers.dev): booking and client payments for small businesses.
- [Prepd](https://go-prepd.vercel.app): a free meal planner with pantry tracking and an offline mode.

The site has a home page, a courses page and three legal pages:

- `/` with Products, What we make, About, FAQ, a short Courses teaser and Contact sections.
- `/courses`: Ignisia Courses with the eight planned topics and a news note.
- `/privacy`: Privacy Policy.
- `/cookies`: Cookie Policy.
- `/terms`: Terms of Use.

## Stack

- Astro 7 with TypeScript, built as a static site with no server adapter.
- Plain CSS. No UI framework and no tracking scripts.
- Manrope variable font, self-hosted from `public/fonts/`. Licensed under the SIL Open Font License 1.1; see `public/fonts/Manrope-LICENSE.txt`.
- One small inline script for scroll reveals. It does nothing when `prefers-reduced-motion` is set, and all content stays visible without JavaScript.
- Playwright for the browser test suite.

`npm run build` writes plain HTML, CSS and static assets to `dist/`. Cloudflare Pages serves that folder directly.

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

`npm test` runs a production build first. Playwright then starts `astro preview` and checks the home page, `/courses` and all three legal pages in Chromium at 360, 768 and 1440 px. It checks for console errors, failed requests, third-party requests, cookies, horizontal overflow, the header and hero logos, the nav, the page copy, course topics, FAQ markup, links, metadata, JSON-LD and required static files. It also checks the scroll reveal and the reduced-motion behaviour.

To save full-page screenshots in the git-ignored `screenshots/` folder:

```sh
CAPTURE_SCREENSHOTS=1 npm test
```

## Edit content

All copy that is likely to change is in [`src/content/site.ts`](src/content/site.ts).

- **Contact address:** change the `site.contact` line. It is rendered in the Contact section, the Courses page note, the FAQ and the footer from this one value. The current text, `contact@ignisia.labs (placeholder)`, is a placeholder and not a working inbox. It is plain text, not a `mailto:` link.
- **Products:** edit the `products` list to change a name, description, link or the button target.
- **What we make:** edit the `principles` list.
- **Courses:** edit the `courseTopics` list and `src/pages/courses.astro`. The title, description and path are in `coursesPage`. The short teaser on the home page is in `src/pages/index.astro`.
- **About:** edit the `about` object.
- **FAQ:** edit the `faq` list. The visible questions and answers and the FAQPage JSON-LD use the same list.
- **Legal pages:** edit the pages in `src/pages/` and the labels, descriptions, titles and paths in the `legal` object. The effective date is `LEGAL_EFFECTIVE_DATE`.
- **Studio URL:** `SITE_URL` is set to `https://ignisia-labs.pages.dev`, the live Cloudflare Pages address. Change it if the final address is different, then run `npm run build`. Canonical, Open Graph, Twitter, JSON-LD, `robots.txt` and `sitemap.xml` all use this value.

The legal pages describe this site as it is: a static site on Cloudflare Pages with no accounts, forms, newsletter, analytics, advertising pixels or tracking scripts. Update the policies if those facts change.

## Brand assets

The supplied files are kept unchanged in `public/brand/`:

- `logo-full.svg`: full wordmark lockup, used in the header and the hero. The header one is smaller; the hero one is larger on phone and desktop.
- `mark.svg`: small mark, used in the footer.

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

Every push to `main` produces a new deployment. The project is live at https://ignisia-labs.pages.dev.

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
  components/         shared header and footer
  content/site.ts     copy, links, contact placeholder, site URL, legal metadata
  layouts/BaseLayout.astro  head tags, metadata, JSON-LD, reveal script
  layouts/LegalLayout.astro shared layout for legal pages
  pages/index.astro   the home page
  pages/courses.astro Ignisia Courses
  pages/privacy.astro Privacy Policy
  pages/cookies.astro Cookie Policy
  pages/terms.astro   Terms of Use
  pages/robots.txt.ts
  pages/sitemap.xml.ts
  styles/global.css   design tokens, motion and responsive styles
tests/
  site.spec.ts        Playwright checks
```
