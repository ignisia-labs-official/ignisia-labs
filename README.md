# Ignisia Labs

The website for Ignisia Labs, a small software studio.

Tagline: From the first spark to a finished tool.

Two products are live:

- [Docket](https://docket.ignisialabs.workers.dev): booking and client payments for small businesses.
- [Prepd](https://go-prepd.vercel.app): a free meal planner with pantry tracking and an offline mode.

The site has a home page, a course library, a notes page and three legal pages:

- `/` with Products, What we make, About, FAQ, a short Courses teaser and Contact sections.
- `/courses`: Ignisia Courses library index, with the eight courses and how a course works.
- `/courses/<slug>/`: one page per course, with lessons, quizzes, checklists, a final project and downloadable templates.
- `/courses/<slug>/research/`: the public research note and sources for that course.
- `/courses/<slug>/templates/<file>`: the templates for that course.
- `/notes`: short studio notes.
- `/privacy`: Privacy Policy.
- `/cookies`: Cookie Policy.
- `/terms`: Terms of Use.

## Stack

- Astro 7 with TypeScript, built as a static site with no server adapter.
- `marked` renders the Markdown inside course lessons and research notes at build time.
- Plain CSS. No UI framework and no tracking scripts.
- Manrope variable font, self-hosted from `public/fonts/`. Licensed under the SIL Open Font License 1.1; see `public/fonts/Manrope-LICENSE.txt`.
- One small inline script for scroll reveals. It does nothing when `prefers-reduced-motion` is set, and all content stays visible without JavaScript.
- Course pages add a small bundled script for progress, quizzes, checklists and copy buttons. Progress is saved in the browser's local storage only. No network calls.
- Playwright for the browser test suite.

`npm run build` writes plain HTML, CSS and static assets to `dist/`. Cloudflare Pages serves that folder directly.

The build keeps clean file URLs (for example `/privacy`) for site pages. A small Astro hook in `astro.config.mjs` writes course pages as `/courses/<slug>/index.html` and research notes as `/courses/<slug>/research/index.html`, so course URLs end with a slash.

## Run locally

Requires Node.js 22.23.4 or newer. The included `.nvmrc` selects Node 22.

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

`npm test` runs a production build first. Playwright then starts `astro preview` and checks the home page, `/courses`, one course page and its research note, `/notes` and all three legal pages in Chromium at 360, 768 and 1440 px. It checks for console errors, failed requests, third-party requests, cookies, horizontal overflow, the header and hero logos, the nav, the page copy, the eight course links, template links and files, FAQ markup, links, metadata, JSON-LD, the sitemap and required static files. It also checks the scroll reveal and the reduced-motion path.

To save screenshots to the git-ignored `screenshots/` folder:

```sh
CAPTURE_SCREENSHOTS=1 npm test
```

## Edit content

All copy that is likely to change is in [`src/content/site.ts`](src/content/site.ts).

- **Contact address:** change the `site.contact` line. It is rendered in the Contact section, the footer, the Courses page, the Notes page, the FAQ and the legal pages from this one value. The current address, `goprepd.official@gmail.com`, is an email link (`mailto:`) outside the FAQ text.
- **Products:** edit the `products` list to change a name, description, link or the button target.
- **What we make and About:** edit the `principles` and `about` objects.
- **FAQ:** edit the `faq` list. The visible questions and answers and the FAQPage JSON-LD use the same list.
- **Notes:** edit the `notes` list. The page title, description and path are in `notesPage`.
- **Courses:** edit the course pages in `src/pages/courses.astro`, `src/pages/courses/[slug]/index.astro` and `src/pages/courses/[slug]/research/index.astro`. The title, description and path are in `coursesPage`.
- **Course content:** one JSON file per course lives in `src/data/courses/`. Research notes live in `research/`. Templates live in `public/courses/<slug>/templates/`. Types and helpers are in `src/lib/courses.ts`. Course titles, lessons and templates flow into the library index, the course pages, the research pages and `sitemap.xml`.
- **Legal pages:** edit the pages in `src/pages/` and the labels, descriptions, titles and paths in the `legal` object. The effective date is `LEGAL_EFFECTIVE_DATE`.
- **Studio URL:** `SITE_URL` is set to `https://ignisia-labs.pages.dev`, the live Cloudflare Pages address. Change it if the final address is different, then run `npm run build`. Canonical, Open Graph, Twitter, JSON-LD, `robots.txt` and `sitemap.xml` all use this value.

The legal pages describe this site as it is: a static site on Cloudflare Pages with no accounts, forms, newsletter, analytics, advertising pixels or tracking scripts. Course progress and notes are saved in the browser's local storage only. Update the policies if those facts change.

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
  courses/<slug>/templates/  downloadable course templates
  fonts/              self-hosted Manrope and its license
  favicon*, apple-touch-icon.png, og-image.png
research/             one research note per course (published under /courses/<slug>/research/)
scripts/
  generate-assets.mjs regenerates icons and the OG image
src/
  components/         shared header and footer
  content/site.ts     copy, links, contact email, site URL, legal metadata
  data/courses/       one JSON file per course: lessons, quizzes, exercises, project, rubric, glossary
  lib/courses.ts      course types and helpers
  scripts/            browser-only progress, quiz, checklist and copy-button logic
  layouts/BaseLayout.astro  head tags, metadata, JSON-LD, reveal script
  layouts/LegalLayout.astro shared layout for legal pages
  pages/index.astro   the home page
  pages/courses.astro Ignisia Courses library index
  pages/courses/[slug]/index.astro  one course page per course
  pages/courses/[slug]/research/index.astro  one research note per course
  pages/notes.astro   studio notes
  pages/privacy.astro Privacy Policy
  pages/cookies.astro Cookie Policy
  pages/terms.astro   Terms of Use
  pages/robots.txt.ts
  pages/sitemap.xml.ts
  styles/global.css   design tokens, motion and responsive styles
  styles/courses.css  course page styles, scoped under .course-scope
tests/
  site.spec.ts        Playwright checks
```
