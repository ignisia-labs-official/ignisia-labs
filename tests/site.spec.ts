import { test, expect, type Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const SITE_URL = 'https://ignisia-labs.pages.dev';
const BASE_ORIGIN = 'http://127.0.0.1:4321';
const CONTACT = 'contact@ignisia.labs (placeholder)';
const TAGLINE = 'From the first spark to a finished tool.';
const EFFECTIVE_DATE = 'December 31, 2026';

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

const legalPages = [
  {
    label: 'Privacy Policy',
    path: '/privacy',
    title: 'Privacy Policy | Ignisia Labs',
    heading: 'Privacy Policy',
    slug: 'privacy',
    description:
      'How Ignisia Labs handles personal information for this website, including hosting logs, email contact, retention and your rights.',
  },
  {
    label: 'Cookie Policy',
    path: '/cookies',
    title: 'Cookie Policy | Ignisia Labs',
    heading: 'Cookie Policy',
    slug: 'cookies',
    description:
      'How this Ignisia Labs website uses cookies and browser storage, and what Cloudflare Pages may process in its hosting logs.',
  },
  {
    label: 'Terms of Use',
    path: '/terms',
    title: 'Terms of Use | Ignisia Labs',
    heading: 'Terms of Use',
    slug: 'terms',
    description:
      'The terms for using the Ignisia Labs website, including allowed use, intellectual property, product links, warranties and liability.',
  },
];

const faq = [
  {
    question: 'Who runs Ignisia Labs?',
    answer:
      'One solo builder runs Ignisia Labs and makes its products. Docket and Prepd are his own apps.',
  },
  {
    question: 'What are Docket and Prepd?',
    answer:
      'Docket is a booking and client payments tool for small businesses. Prepd is a free meal planner. Docket is a product of Ignisia Labs. Prepd is a product of Ignisia Labs.',
  },
  {
    question: 'Are the products free?',
    answer:
      'Prepd is free to use with no paywalls and works offline. This site does not state a price for Docket.',
  },
  {
    question: 'Will there be courses?',
    answer: `Courses are coming on AI workflows, app development and similar practical software topics. They are not open yet. To hear when they open, use the contact address on this site: ${CONTACT}.`,
  },
  {
    question: 'How can I get in touch?',
    answer: `Use the contact address on this site: ${CONTACT}. The address is a placeholder until a real inbox is ready.`,
  },
  {
    question: 'Is this site tracking me?',
    answer:
      'No. This site has no accounts, forms, newsletter, analytics, advertising pixels or tracking scripts of its own. It sets no cookies. Cloudflare Pages may keep basic technical logs to deliver the site and keep it secure.',
  },
];

const viewports = [
  { name: 'phone-360', width: 360, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

const footerLabels = [
  'Contact',
  'Privacy Policy',
  'Cookie Policy',
  'Terms of Use',
];

function normalize(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

function watchForErrors(page: Page) {
  const problems: string[] = [];
  const externalRequests: string[] = [];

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
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.origin !== BASE_ORIGIN) {
      externalRequests.push(request.url());
    }
  });

  return { problems, externalRequests };
}

async function getLayout(page: Page) {
  return page.evaluate(() => {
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

    const logoElement = document.querySelector('.brand img');
    if (!(logoElement instanceof HTMLImageElement)) {
      throw new Error('Missing header logo');
    }
    const logoBox = logoElement.getBoundingClientRect();

    const navLinks = Array.from(
      document.querySelectorAll('.site-nav .header-link'),
    ).map((element) => {
      const box = element.getBoundingClientRect();
      return {
        text: (element.textContent ?? '').trim(),
        href: element.getAttribute('href'),
        left: box.left,
        right: box.right,
        top: box.top,
        bottom: box.bottom,
        width: box.width,
        height: box.height,
      };
    });

    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflowing,
      header: rect('.site-header__inner'),
      logo: {
        src: logoElement.getAttribute('src'),
        alt: logoElement.getAttribute('alt'),
        naturalWidth: logoElement.naturalWidth,
        naturalHeight: logoElement.naturalHeight,
        left: logoBox.left,
        right: logoBox.right,
        top: logoBox.top,
        bottom: logoBox.bottom,
        width: logoBox.width,
        height: logoBox.height,
      },
      navLinks,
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
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    const step = Math.max(240, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y <= root.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    window.scrollTo(0, root.scrollHeight);
    await new Promise((resolve) => setTimeout(resolve, 540));
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  });
}

function expectHeader(layout: Awaited<ReturnType<typeof getLayout>>, home: boolean) {
  expect(layout.header.height).toBeLessThanOrEqual(82);
  expect(layout.logo.src).toBe('/brand/logo-full.svg');
  expect(layout.logo.alt).toBe('Ignisia Labs');
  expect(layout.logo.naturalWidth).toBeGreaterThan(0);
  expect(layout.logo.height).toBeGreaterThanOrEqual(28);
  expect(layout.logo.left).toBeGreaterThanOrEqual(0);
  expect(layout.logo.right).toBeLessThanOrEqual(layout.innerWidth);

  expect(layout.navLinks.map((link) => link.text)).toEqual([
    'Products',
    'Courses',
  ]);
  expect(layout.navLinks.map((link) => link.href)).toEqual(
    home ? ['#products', '#courses'] : ['/#products', '/#courses'],
  );

  const firstLink = layout.navLinks[0];
  const lastLink = layout.navLinks[layout.navLinks.length - 1];
  expect(firstLink.left).toBeGreaterThanOrEqual(layout.logo.right + 8);
  expect(lastLink.right).toBeLessThanOrEqual(layout.innerWidth);
  for (const link of layout.navLinks) {
    expect(link.width).toBeGreaterThan(30);
    expect(link.top).toBeGreaterThanOrEqual(layout.header.top);
    expect(link.bottom).toBeLessThanOrEqual(layout.header.bottom);
  }
}

for (const viewport of viewports) {
  test(`${viewport.name}: home loads cleanly and stays inside the viewport`, async ({
    page,
  }) => {
    const { problems, externalRequests } = watchForErrors(page);
    await page.setViewportSize(viewport);
    const response = await page.goto('/', { waitUntil: 'networkidle' });

    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.fonts.check('800 48px Manrope')),
    ).toBe(true);
    await expect(page.locator('h1')).toHaveCount(1);

    const layout = await getLayout(page);
    expect(layout.overflowing, 'elements past the viewport edge').toEqual([]);
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth);
    expectHeader(layout, true);

    const renderedHeadline = await page.locator('h1').innerText();
    expect(normalize(renderedHeadline)).toBe(TAGLINE);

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
      await scrollThrough(page);
      const dir = join(process.cwd(), 'screenshots');
      await mkdir(join(dir, 'sections'), { recursive: true });
      await page.screenshot({
        path: join(dir, `home-${viewport.name}.png`),
        fullPage: true,
      });
      const sections = [
        ['header', '.site-header'],
        ['footer', '.site-footer'],
        ['courses', '#courses'],
        ['about', '#about'],
        ['faq', '#faq'],
      ] as const;
      for (const [name, selector] of sections) {
        await page.locator(selector).screenshot({
          path: join(dir, 'sections', `${name}-${viewport.name}.png`),
        });
      }
    }

    expect(problems).toEqual([]);
    expect(externalRequests).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });
}

for (const legalPage of legalPages) {
  for (const viewport of viewports) {
    test(`${viewport.name}: ${legalPage.path} loads cleanly and stays inside the viewport`, async ({
      page,
    }) => {
      const { problems, externalRequests } = watchForErrors(page);
      await page.setViewportSize(viewport);
      const response = await page.goto(legalPage.path, {
        waitUntil: 'networkidle',
      });

      expect(response?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(legalPage.heading);
      await expect(page.locator('.legal__date')).toHaveText(
        `Effective date: ${EFFECTIVE_DATE}`,
      );

      const layout = await getLayout(page);
      expect(layout.overflowing, 'elements past the viewport edge').toEqual([]);
      expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth);
      expectHeader(layout, false);

      if (process.env.CAPTURE_SCREENSHOTS === '1') {
        await scrollThrough(page);
        const dir = join(process.cwd(), 'screenshots');
        await mkdir(dir, { recursive: true });
        await page.screenshot({
          path: join(dir, `legal-${legalPage.slug}-${viewport.name}.png`),
          fullPage: true,
        });
      }

      expect(problems).toEqual([]);
      expect(externalRequests).toEqual([]);
      expect(await page.context().cookies()).toEqual([]);
    });
  }
}

test('home content, FAQ, links and metadata are correct', async ({ page }) => {
  const { problems, externalRequests } = watchForErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  await expect(page).toHaveTitle('Ignisia Labs');

  const headings = await page.locator('h1, h2, h3').allInnerTexts();
  expect(headings.map(normalize)).toEqual([
    TAGLINE,
    'Products',
    'Docket',
    'Prepd',
    'What we make',
    'Courses',
    'About',
    'FAQ',
    'Contact',
  ]);

  const summary = await page.locator('.hero__lede').innerText();
  expect(summary).toContain('Ignisia Labs is a small studio');
  expect(summary).toContain('Two tools are live today.');

  await expect(page.locator('.hero__mark')).toHaveAttribute(
    'src',
    '/brand/mark.svg',
  );
  await expect(page.locator('.site-header .brand img')).toHaveAttribute(
    'src',
    '/brand/logo-full.svg',
  );
  await expect(page.locator('.site-nav .header-link')).toHaveText([
    'Products',
    'Courses',
  ]);
  await expect(
    page.locator('.site-nav .header-link').nth(0),
  ).toHaveAttribute('href', '#products');
  await expect(
    page.locator('.site-nav .header-link').nth(1),
  ).toHaveAttribute('href', '#courses');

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

  await expect(page.locator('#courses .status')).toHaveText('Coming soon');
  const coursesText = normalize(await page.locator('#courses').innerText());
  expect(coursesText).toContain('AI workflows');
  expect(coursesText).toContain('app development');
  expect(coursesText).toContain('not open yet');
  expect(coursesText).toContain(CONTACT);
  expect(coursesText).toContain('no form');
  expect(coursesText).toContain('no mailing list');
  await expect(page.locator('#courses .text-link')).toHaveAttribute(
    'href',
    '#contact',
  );

  await expect(page.locator('#about .about__lead')).toContainText(
    'small software studio',
  );
  await expect(page.locator('#about .about__columns p')).toHaveCount(2);
  const aboutText = normalize(await page.locator('#about').innerText());
  expect(aboutText).toContain('Docket and Prepd are our own products.');
  expect(aboutText).toContain('No dark patterns.');

  await page.locator('.faq__item').evaluateAll((items) => {
    for (const item of items) {
      (item as HTMLDetailsElement).open = true;
    }
  });
  await expect(page.locator('.faq__item')).toHaveCount(faq.length);
  expect((await page.locator('.faq__question').allInnerTexts()).map(normalize)).toEqual(
    faq.map((item) => item.question),
  );
  expect((await page.locator('.faq__answer').allInnerTexts()).map(normalize)).toEqual(
    faq.map((item) => item.answer),
  );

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

  const footerLegal = page.locator('.site-footer__legal a');
  await expect(footerLegal).toHaveText(footerLabels);
  expect(
    await footerLegal.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    ),
  ).toEqual(['#contact', '/privacy', '/cookies', '/terms']);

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

  const scripts = await page
    .locator('script:not([type="application/ld+json"])')
    .evaluateAll((elements) =>
      elements.map((element) => ({
        src: element.getAttribute('src'),
        type: element.getAttribute('type'),
      })),
    );
  expect(scripts).toEqual([{ src: null, type: null }]);
  await expect(
    page.locator('script[type="application/ld+json"]'),
  ).toHaveCount(1);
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

  const structured = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      '{}',
  );
  expect(structured['@context']).toBe('https://schema.org');
  const graph: Record<string, unknown>[] = structured['@graph'];
  expect(graph.map((node) => node['@type']).sort()).toEqual([
    'FAQPage',
    'Organization',
  ]);

  const organization = graph.find(
    (node) => node['@type'] === 'Organization',
  );
  expect(organization).toMatchObject({
    name: 'Ignisia Labs',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    sameAs: [],
  });

  const faqPage = graph.find((node) => node['@type'] === 'FAQPage') as
    | { mainEntity: { name: string; acceptedAnswer: { text: string } }[] }
    | undefined;
  expect(faqPage).toBeTruthy();
  expect(
    faqPage!.mainEntity.map((item) => ({
      question: item.name,
      answer: item.acceptedAnswer.text,
    })),
  ).toEqual(faq);

  expect(problems).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('legal pages have accurate content, metadata and footer links', async ({
  page,
}) => {
  const { problems, externalRequests } = watchForErrors(page);

  for (const legalPage of legalPages) {
    const response = await page.goto(legalPage.path, {
      waitUntil: 'networkidle',
    });
    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);

    await expect(page).toHaveTitle(legalPage.title);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(legalPage.heading);
    await expect(page.locator('.legal__date')).toHaveText(
      `Effective date: ${EFFECTIVE_DATE}`,
    );

    const sectionTitles = (
      await page.locator('.legal-section h2').allInnerTexts()
    ).map(normalize);
    expect(sectionTitles.length).toBeGreaterThanOrEqual(6);
    expect(sectionTitles).toContain('Contact');

    const bodyText = normalize(await page.locator('.legal').innerText());
    expect(bodyText).toContain(CONTACT);
    expect(bodyText).not.toContain('\u2014');

    if (legalPage.path === '/privacy') {
      expect(sectionTitles).toEqual(
        expect.arrayContaining([
          'What we collect',
          'How we use information',
          'Legal basis',
          'Retention',
          'Third party hosting',
          'Your rights',
          'Children',
        ]),
      );
      expect(bodyText).toContain('PIPEDA');
      expect(bodyText).toContain('GDPR');
      expect(bodyText).toContain('no accounts');
      expect(bodyText).toContain('no forms');
      expect(bodyText).toContain('no newsletter');
      expect(bodyText).toContain('no analytics');
      expect(bodyText).toContain('no advertising pixels');
      expect(bodyText).toContain('Cloudflare Pages');
    }

    if (legalPage.path === '/cookies') {
      expect(bodyText).toContain('This website sets no cookies.');
      expect(bodyText).toContain('Cloudflare Pages');
      expect(bodyText).toContain('IP address');
      expect(bodyText).toContain('request time');
      expect(bodyText).toContain('user agent');
    }

    if (legalPage.path === '/terms') {
      expect(sectionTitles).toEqual(
        expect.arrayContaining([
          'Allowed use',
          'Intellectual property',
          'Product names and links to other sites',
          'No warranty',
          'Limitation of liability',
        ]),
      );
      expect(bodyText).toContain('"as is"');
      expect(bodyText).toContain('Prepd is free to use with no paywalls.');
    }

    await expect(page.locator('.site-footer__legal a')).toHaveText(
      footerLabels,
    );
    expect(
      await page
        .locator('.site-footer__legal a')
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute('href')),
        ),
    ).toEqual(['/#contact', '/privacy', '/cookies', '/terms']);
    await expect(page.locator('.site-footer__links a')).toHaveCount(2);
    await expect(page.locator('.site-footer__contact')).toHaveText(CONTACT);
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    await expect(page.locator('form')).toHaveCount(0);

    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      legalPage.description,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${SITE_URL}${legalPage.path}`,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      `${SITE_URL}${legalPage.path}`,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      legalPage.title,
    );
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
      'content',
      legalPage.description,
    );

    const scripts = await page
      .locator('script:not([type="application/ld+json"])')
      .evaluateAll((elements) =>
        elements.map((element) => element.getAttribute('src')),
      );
    expect(scripts).toEqual([null]);
    await expect(
      page.locator('script[type="application/ld+json"]'),
    ).toHaveCount(1);

    const structured = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent()) ??
        '{}',
    );
    const graph: Record<string, unknown>[] = structured['@graph'];
    expect(graph.map((node) => node['@type'])).toEqual(['Organization']);
    expect(graph[0]).toMatchObject({
      name: 'Ignisia Labs',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      sameAs: [],
    });

    expect(await page.context().cookies()).toEqual([]);
  }

  expect(problems).toEqual([]);
  expect(externalRequests).toEqual([]);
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

  for (const legalPage of legalPages) {
    const response = await request.get(legalPage.path);
    expect(response.status(), legalPage.path).toBe(200);
  }

  const ogImage = await (await request.get('/og-image.png')).body();
  expect(ogImage.subarray(1, 4).toString('ascii')).toBe('PNG');
  expect(ogImage.readUInt32BE(16)).toBe(1200);
  expect(ogImage.readUInt32BE(20)).toBe(630);

  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-agent: *');
  expect(robots).toContain('Allow: /');
  expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain(`<loc>${SITE_URL}/</loc>`);
  for (const legalPage of legalPages) {
    expect(sitemap).toContain(`<loc>${SITE_URL}${legalPage.path}</loc>`);
  }
});

test('scroll reveal and reduced motion work', async ({ page, browser }) => {
  const { problems, externalRequests } = watchForErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });

  expect(
    await page
      .locator('html')
      .evaluate((element) => element.classList.contains('js-reveal')),
  ).toBe(true);

  const animations = await page.evaluate(() => {
    const mark = document.querySelector('.hero__mark');
    const title = document.querySelector('.hero__title');
    if (!mark || !title) throw new Error('Missing hero elements');
    return {
      mark: getComputedStyle(mark).animationName,
      title: getComputedStyle(title).animationName,
    };
  });
  expect(animations).toEqual({ mark: 'rise-in', title: 'rise-in' });

  const intro = page.locator('#courses .courses__intro');
  await expect(intro).not.toHaveAttribute('data-revealed', '');
  await intro.scrollIntoViewIfNeeded();
  await expect(intro).toHaveAttribute('data-revealed', '');
  await expect(intro).toHaveCSS('opacity', '1');

  const product = page.locator('.product').first();
  await product.scrollIntoViewIfNeeded();
  await expect(product).toHaveAttribute('data-revealed', '');
  const dotAnimation = await product
    .locator('.status__dot')
    .evaluate((element) => getComputedStyle(element, '::after').animationName);
  expect(dotAnimation).toBe('dot-ping');

  const reduced = await browser.newContext({
    baseURL: BASE_ORIGIN,
    reducedMotion: 'reduce',
  });
  const reducedPage = await reduced.newPage();
  const reducedWatch = watchForErrors(reducedPage);
  await reducedPage.goto('/', { waitUntil: 'networkidle' });

  expect(
    await reducedPage
      .locator('html')
      .evaluate((element) => element.classList.contains('js-reveal')),
  ).toBe(false);

  const reducedStyles = await reducedPage.evaluate(() => {
    const hero = document.querySelector('.hero__mark');
    const title = document.querySelector('.hero__title');
    const introElement = document.querySelector('#courses .courses__intro');
    const button = document.querySelector('.product .button');
    if (!hero || !title || !introElement || !button) {
      throw new Error('Missing elements');
    }
    const introStyle = getComputedStyle(introElement);
    const buttonStyle = getComputedStyle(button);
    return {
      heroAnimation: getComputedStyle(hero).animationName,
      titleAnimation: getComputedStyle(title).animationName,
      introOpacity: introStyle.opacity,
      introAnimation: introStyle.animationName,
      buttonTransitionDuration: buttonStyle.transitionDuration,
    };
  });
  expect(reducedStyles.heroAnimation).toBe('none');
  expect(reducedStyles.titleAnimation).toBe('none');
  expect(reducedStyles.introOpacity).toBe('1');
  expect(reducedStyles.introAnimation).toBe('none');
  expect(reducedStyles.buttonTransitionDuration).toBe('0s');

  await reducedPage.locator('#courses .courses__intro').scrollIntoViewIfNeeded();
  await expect(
    reducedPage.locator('#courses .courses__intro'),
  ).toHaveCSS('opacity', '1');

  expect(reducedWatch.problems).toEqual([]);
  expect(reducedWatch.externalRequests).toEqual([]);
  await reduced.close();

  expect(problems).toEqual([]);
  expect(externalRequests).toEqual([]);
});
