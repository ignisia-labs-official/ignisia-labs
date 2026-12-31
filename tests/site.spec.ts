import { test, expect, type Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const SITE_URL = 'https://ignisia-labs.pages.dev';
const CONTACT = 'contact@ignisia.labs (placeholder)';
const TAGLINE = 'From the first spark to a finished tool.';

const products = [
  {
    name: 'Docket',
    summary:
      'Booking and client payments for small businesses. A booking page, a dashboard and a pay-first flow, live at docket.ameeksinghv.workers.dev.',
    url: 'https://docket.ameeksinghv.workers.dev',
  },
  {
    name: 'Prepd',
    summary:
      'A free meal planner. Plan the week, keep count of your pantry and get a grocery list that buys only what is missing. Free to use with no paywalls, at go-prepd.vercel.app.',
    url: 'https://go-prepd.vercel.app',
  },
];

const pointTitles = [
  'Small tools that do one job properly.',
  'No bloat, no dark patterns, no surprise paywalls on Prepd.',
  'Works on a phone first, and Prepd works offline.',
];

const viewports = [
  { name: 'phone-360', width: 360, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

function watchForErrors(page: Page) {
  const problems: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error') {
      problems.push(`console: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => {
    problems.push(`pageerror: ${error.message}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400) {
      problems.push(`http ${response.status()}: ${response.url()}`);
    }
  });
  page.on('requestfailed', (request) => {
    problems.push(`request failed: ${request.url()}`);
  });

  return problems;
}

for (const viewport of viewports) {
  test(`${viewport.name}: loads cleanly and stays inside the viewport`, async ({
    page,
  }) => {
    const problems = watchForErrors(page);
    await page.setViewportSize(viewport);
    const response = await page.goto('/', { waitUntil: 'networkidle' });

    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.fonts.check('800 48px Manrope'))).toBe(
      true,
    );

    const layout = await page.evaluate(() => {
      const overflowing = Array.from(document.querySelectorAll('body *'))
        .filter((element) => {
          const styles = getComputedStyle(element);
          if (styles.position === 'fixed') return false;
          const box = element.getBoundingClientRect();
          if (box.width === 0 || box.height === 0) return false;
          return box.left < -0.5 || box.right > window.innerWidth + 0.5;
        })
        .map((element) => {
          const htmlElement = element as HTMLElement;
          return `${htmlElement.tagName.toLowerCase()}.${htmlElement.className}`;
        });

      const rect = (selector: string) => {
        const element = document.querySelector(selector);
        if (!element) throw new Error(`Missing ${selector}`);
        const box = element.getBoundingClientRect();
        return {
          top: box.top,
          right: box.right,
          bottom: box.bottom,
          left: box.left,
          width: box.width,
          height: box.height,
        };
      };

      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflowing,
        header: rect('.site-header__inner'),
        cards: Array.from(document.querySelectorAll('.product')).map(
          (element) => {
            const box = element.getBoundingClientRect();
            return {
              top: box.top,
              right: box.right,
              bottom: box.bottom,
              left: box.left,
              width: box.width,
              height: box.height,
            };
          },
        ),
      };
    });

    expect(layout.overflowing, 'elements past the viewport edge').toEqual([]);
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth);
    expect(layout.header.height).toBeLessThanOrEqual(82);

    // innerText reflects rendered spaces, so this catches joined words at wraps.
    const renderedHeadline = await page.locator('h1').innerText();
    expect(renderedHeadline.replace(/\s+/g, ' ').trim()).toBe(TAGLINE);

    expect(layout.cards).toHaveLength(2);
    if (viewport.width === 360) {
      expect(layout.cards[1].top).toBeGreaterThan(layout.cards[0].bottom + 8);
    } else {
      expect(layout.cards[1].left).toBeGreaterThan(layout.cards[0].right);
      expect(
        Math.abs(layout.cards[0].top - layout.cards[1].top),
      ).toBeLessThanOrEqual(41);
    }

    if (process.env.CAPTURE_SCREENSHOTS === '1') {
      await mkdir(join(process.cwd(), 'screenshots'), { recursive: true });
      await page.screenshot({
        path: join(process.cwd(), 'screenshots', `${viewport.name}.png`),
        fullPage: true,
      });
    }

    expect(problems).toEqual([]);
  });
}

test('page content, links and metadata are correct', async ({ page }) => {
  const problems = watchForErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });

  await expect(page).toHaveTitle('Ignisia Labs');

  const headings = await page.locator('h1, h2, h3').allInnerTexts();
  expect(headings.map((text) => text.replace(/\s+/g, ' ').trim())).toEqual([
    TAGLINE,
    'Products',
    'Docket',
    'Prepd',
    'What we make',
    'Contact',
  ]);

  const summary = await page.locator('.hero__lede').innerText();
  expect(summary).toContain('Ignisia Labs is a small studio');
  expect(summary).toContain('Two tools are live today.');

  await expect(page.locator('.product')).toHaveCount(2);
  await expect(page.locator('.product__copy')).toHaveText(
    products.map((product) => product.summary),
  );
  await expect(page.locator('.product .button')).toHaveText([
    'Open Docket (opens in a new tab)',
    'Open Prepd (opens in a new tab)',
  ]);

  for (const [index, product] of products.entries()) {
    const button = page.locator('.product .button').nth(index);
    await expect(button).toHaveAttribute('href', product.url);
    await expect(button).toHaveAttribute('target', '_blank');
    await expect(button).toHaveAttribute('rel', 'noopener noreferrer');
  }

  await expect(page.locator('.value__title')).toHaveText(pointTitles);
  await expect(page.locator('.contact__line')).toContainText(CONTACT);
  await expect(page.locator('.contact__address')).toHaveText(CONTACT);
  await expect(page.locator('.site-footer__contact')).toHaveText(CONTACT);
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);

  await expect(page.locator('.site-footer__brand p')).toHaveText(
    '© 2026 Ignisia Labs',
  );
  await expect(page.locator('.site-footer__links a')).toHaveCount(2);
  await expect(
    page.locator(`.site-footer__links a[href="${products[0].url}"]`),
  ).toHaveCount(1);
  await expect(
    page.locator(`.site-footer__links a[href="${products[1].url}"]`),
  ).toHaveCount(1);

  const documentHtml = await page.content();
  expect(documentHtml).not.toContain('\u2014');

  const images = page.locator('img');
  await expect(images).toHaveCount(3);
  for (const image of await images.all()) {
    expect((await image.getAttribute('alt'))?.trim()).toBeTruthy();
    expect(
      await image.evaluate(
        (element) => (element as HTMLImageElement).naturalWidth,
      ),
    ).toBeGreaterThan(0);
  }

  await expect(
    page.locator('script:not([type="application/ld+json"])'),
  ).toHaveCount(0);
  await expect(page.locator('form')).toHaveCount(0);

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    /.+/,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${SITE_URL}/`,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'Ignisia Labs',
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    `${SITE_URL}/`,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    `${SITE_URL}/og-image.png`,
  );
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
    'content',
    '1200',
  );
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
    'content',
    '630',
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    `${SITE_URL}/og-image.png`,
  );

  const jsonLd = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      '{}',
  );
  expect(jsonLd).toMatchObject({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Ignisia Labs',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    sameAs: [],
  });

  expect(problems).toEqual([]);
});

test('static assets and crawler files are present', async ({ request }) => {
  const assets = [
    '/brand/logo-full.svg',
    '/brand/mark.svg',
    '/favicon.ico',
    '/favicon.svg',
    '/favicon-32x32.png',
    '/apple-touch-icon.png',
    '/og-image.png',
    '/robots.txt',
    '/sitemap.xml',
    '/fonts/manrope-latin-wght-normal.woff2',
  ];

  for (const asset of assets) {
    const response = await request.get(asset);
    expect(response.status(), asset).toBe(200);
  }

  const ogImage = await (await request.get('/og-image.png')).body();
  expect(ogImage.subarray(1, 4).toString('ascii')).toBe('PNG');
  expect(ogImage.readUInt32BE(16)).toBe(1200);
  expect(ogImage.readUInt32BE(20)).toBe(630);

  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-agent: *');
  expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain(`<loc>${SITE_URL}/</loc>`);
});
