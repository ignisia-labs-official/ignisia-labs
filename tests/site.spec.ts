import { test, expect, type Page } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const SITE_URL = 'https://ignisia-labs.pages.dev';
const BASE_ORIGIN = 'http://127.0.0.1:4321';
const CONTACT = 'goprepd.official@gmail.com';
const CONTACT_HREF = `mailto:${CONTACT}`;
const TAGLINE = 'From the first spark to a finished tool.';
const EFFECTIVE_DATE = 'December 31, 2026';
const OLD_COURSES_HOST = ['ignisia-courses', 'pages', 'dev'].join('.');

interface CourseFixture {
  slug: string;
  number: number;
  title: string;
  promise: string;
  time: string;
  modules: {
    id: string;
    title: string;
    lessons: { id: string; title: string }[];
    quiz: unknown[];
    exercise: { items: string[] };
  }[];
  templates: { name: string; path: string; description: string }[];
  research: { path: string; sources: number };
}

const coursesDir = join(process.cwd(), 'src', 'data', 'courses');
const courses: CourseFixture[] = readdirSync(coursesDir)
  .filter((name) => name.endsWith('.json'))
  .map(
    (name) =>
      JSON.parse(readFileSync(join(coursesDir, name), 'utf8')) as CourseFixture,
  )
  .sort((a, b) => a.number - b.number);

const firstCourse = courses[0];

const products = [
  {
    name: 'Docket',
    summary:
      'Booking and client payments for small businesses. A booking page, a dashboard and a pay-first flow, live at docket.ignisialabs.workers.dev.',
    url: 'https://docket.ignisialabs.workers.dev',
  },
  {
    name: 'Prepd',
    summary:
      'A free meal planner. Plan the week, keep count of your pantry and get a grocery list that buys only what is missing. Free to use with no paywalls, at go-prepd.vercel.app.',
    url: 'https://go-prepd.vercel.app',
  },
];

const pointTitles = [
  'Small focused tools that do one job properly.',
  'Simple pricing and no dark patterns.',
  'Works on a phone first.',
];

const coursesPage = {
  path: '/courses',
  title: 'Courses | Ignisia Labs',
  heading: 'Ignisia Courses',
  description:
    'Eight free, interactive courses for people who build software on their own. Short lessons, a research page and templates, with no account needed.',
};

const notesPage = {
  path: '/notes',
  title: 'Notes | Ignisia Labs',
  heading: 'Notes',
  description:
    'Short studio notes from Ignisia Labs about what it ships and how: the free courses on this site, Docket pricing, Prepd and this plain static site.',
};

const noteTitles = [
  'The courses are live and free on this site',
  'Docket keeps one clear price',
  'Prepd is free forever, with no paywall',
  'This site is plain on purpose',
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
    question: 'How does a small studio run two products at once?',
    answer:
      'Ignisia Labs has one solo builder, and he builds and runs Docket and Prepd himself. Both are kept small and focused on one job each, which makes them easier to build, test and look after. The studio stays small on purpose.',
  },
  {
    question: 'Is Prepd really free, and why?',
    answer:
      'Yes. Prepd is free to use with no paywalled features, and it works offline. We keep it free because planning the week, tracking your pantry and making a grocery list should not sit behind a paywall.',
  },
  {
    question: 'What does Docket cost, and who is it for?',
    answer:
      'Docket costs $9 per month or $70 per year, with a 14-day free trial. Several add-ons are optional: $5 per month removes the site watermark, $10 per month lifts the client limit to unlimited and gives 10 collaborators, $2 per month is charged per extra collaborator, and $20 per month adds in-site billing. It suits small businesses that want a booking page, a dashboard and a pay-first flow in one place.',
  },
  {
    question: 'Do I need an account or an email address to use your tools?',
    answer:
      'Not to use this site or the courses. Neither has accounts, forms or a newsletter, so you never need to sign in or leave an email address. Docket and Prepd are separate sites and explain what they need when you open them.',
  },
  {
    question: 'Do the courses cost money, and do I need an account?',
    answer:
      'No. All eight courses are live now on this site, under /courses. They are free to read and need no account. Each course has short lessons, a research page and 7 or 8 templates you can use in your own work.',
  },
  {
    question: 'How do you use AI in your work, and do you hide it?',
    answer:
      'We use AI tools in our everyday software work, for example to draft text, do research and check code, and we do not hide it. A person still makes the decisions and checks the result. AI workflows are also one of the eight course topics.',
  },
  {
    question: 'Can I ask you to build something for me?',
    answer: `This site does not offer custom builds. If you have a question or an idea, send an email to ${CONTACT}.`,
  },
];

const viewports = [
  { name: 'phone-360', width: 360, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

const navLabels = ['Products', 'Courses', 'Notes'];
const navHrefs = (home: boolean) =>
  home ? ['#products', '/courses', '/notes'] : ['/#products', '/courses', '/notes'];

const footerLabels = [
  'Contact',
  'Courses',
  'Notes',
  'Privacy Policy',
  'Cookie Policy',
  'Terms of Use',
];

const footerHrefs = (home: boolean) => [
  home ? '#contact' : '/#contact',
  '/courses',
  '/notes',
  '/privacy',
  '/cookies',
  '/terms',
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
    if (url.origin !== BASE_ORIGIN && url.protocol !== 'data:') {
      externalRequests.push(request.url());
    }
  });

  return { problems, externalRequests };
}

async function getLayout(page: Page) {
  return page.evaluate(() => {
    const insideScroller = (element: Element) => {
      let parent = element.parentElement;
      while (parent && parent !== document.body) {
        const styles = getComputedStyle(parent);
        if (/(auto|scroll|hidden|clip)/.test(styles.overflowX)) return true;
        parent = parent.parentElement;
      }
      return false;
    };

    const overflowing = Array.from(document.querySelectorAll('body *'))
      .filter((element) => {
        const styles = getComputedStyle(element);
        if (styles.position === 'fixed') return false;
        if (element.closest('.sr-only')) return false;
        const box = element.getBoundingClientRect();
        if (box.width === 0 || box.height === 0) return false;
        if (insideScroller(element)) return false;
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

    const heroLogoElement = document.querySelector('.hero__logo');
    let heroLogo = null;
    if (heroLogoElement instanceof HTMLImageElement) {
      const box = heroLogoElement.getBoundingClientRect();
      heroLogo = {
        src: heroLogoElement.getAttribute('src'),
        alt: heroLogoElement.getAttribute('alt'),
        naturalWidth: heroLogoElement.naturalWidth,
        naturalHeight: heroLogoElement.naturalHeight,
        left: box.left,
        right: box.right,
        top: box.top,
        bottom: box.bottom,
        width: box.width,
        height: box.height,
      };
    }

    const navLinks = Array.from(
      document.querySelectorAll('.site-nav .header-link'),
    ).map((element) => {
      const box = element.getBoundingClientRect();
      return {
        text: (element.textContent ?? '').trim(),
        href: element.getAttribute('href'),
        current: element.getAttribute('aria-current'),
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
      heroLogo,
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
  expect(layout.logo.height).toBeGreaterThanOrEqual(23);
  expect(layout.logo.left).toBeGreaterThanOrEqual(0);
  expect(layout.logo.right).toBeLessThanOrEqual(layout.innerWidth);

  expect(layout.navLinks.map((link) => link.text)).toEqual(navLabels);
  expect(layout.navLinks.map((link) => link.href)).toEqual(navHrefs(home));

  const firstLink = layout.navLinks[0];
  const lastLink = layout.navLinks[layout.navLinks.length - 1];
  expect(firstLink.left).toBeGreaterThanOrEqual(layout.logo.right + 4);
  expect(lastLink.right).toBeLessThanOrEqual(layout.innerWidth);
  for (const link of layout.navLinks) {
    expect(link.width).toBeGreaterThan(24);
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

    expect(layout.heroLogo, 'hero full logo lockup').toBeTruthy();
    expect(layout.heroLogo!.src).toBe('/brand/logo-full.svg');
    expect(layout.heroLogo!.alt).toBe('Ignisia Labs');
    expect(layout.heroLogo!.naturalWidth).toBeGreaterThan(
      layout.heroLogo!.naturalHeight,
    );
    expect(layout.heroLogo!.width).toBeGreaterThan(
      layout.heroLogo!.height * 4,
    );
    expect(layout.heroLogo!.height).toBeGreaterThanOrEqual(48);
    expect(layout.heroLogo!.height).toBeLessThanOrEqual(96);
    expect(layout.heroLogo!.height).toBeGreaterThan(layout.logo.height * 1.5);
    expect(layout.heroLogo!.left).toBeGreaterThanOrEqual(0);
    expect(layout.heroLogo!.right).toBeLessThanOrEqual(layout.innerWidth);
    expect(layout.heroLogo!.top).toBeGreaterThan(layout.header.bottom);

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
        ['hero', '.hero'],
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

for (const viewport of viewports) {
  test(`${viewport.name}: /courses loads cleanly and stays inside the viewport`, async ({
    page,
  }) => {
    const { problems, externalRequests } = watchForErrors(page);
    await page.setViewportSize(viewport);
    const response = await page.goto(coursesPage.path, {
      waitUntil: 'networkidle',
    });

    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.fonts.check('800 48px Manrope')),
    ).toBe(true);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(coursesPage.heading);

    const layout = await getLayout(page);
    expect(layout.overflowing, 'elements past the viewport edge').toEqual([]);
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth);
    expect(layout.heroLogo).toBeNull();
    expectHeader(layout, false);
    expect(layout.navLinks.map((link) => link.current)).toEqual([
      null,
      'page',
      null,
    ]);

    await expect(page.locator('.course')).toHaveCount(courses.length);
    await expect(page.locator('.page-hero .status')).toHaveText('Live');

    if (process.env.CAPTURE_SCREENSHOTS === '1') {
      await scrollThrough(page);
      const dir = join(process.cwd(), 'screenshots');
      await mkdir(join(dir, 'sections'), { recursive: true });
      await page.screenshot({
        path: join(dir, `courses-${viewport.name}.png`),
        fullPage: true,
      });
      const sections = [
        ['courses-hero', '.page-hero'],
        ['courses-list', '.course-list'],
        ['courses-steps', '.course-steps'],
        ['courses-free', '.news-panel'],
        ['courses-header', '.site-header'],
        ['courses-footer', '.site-footer'],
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

for (const viewport of viewports) {
  test(`${viewport.name}: ${firstCourse.slug} course page loads cleanly and stays inside the viewport`, async ({
    page,
  }) => {
    const { problems, externalRequests } = watchForErrors(page);
    await page.setViewportSize(viewport);
    const response = await page.goto(`/courses/${firstCourse.slug}/`, {
      waitUntil: 'networkidle',
    });

    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.fonts.check('800 48px Manrope')),
    ).toBe(true);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(firstCourse.title);

    const layout = await getLayout(page);
    expect(layout.overflowing, 'elements past the viewport edge').toEqual([]);
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth);
    expect(layout.heroLogo).toBeNull();
    expectHeader(layout, false);
    expect(layout.navLinks.map((link) => link.current)).toEqual([
      null,
      'page',
      null,
    ]);

    await expect(page.locator('.course-scope')).toHaveCount(1);
    await expect(page.locator('.site-footer__contact')).toHaveAttribute(
      'href',
      CONTACT_HREF,
    );

    if (process.env.CAPTURE_SCREENSHOTS === '1') {
      await scrollThrough(page);
      const dir = join(process.cwd(), 'screenshots');
      await mkdir(join(dir, 'sections'), { recursive: true });
      await page.screenshot({
        path: join(dir, `course-${firstCourse.slug}-${viewport.name}.png`),
        fullPage: true,
      });
      const sections = [
        ['course-hero', '.course-head'],
        ['course-intro', '.course-intro'],
        ['course-header', '.site-header'],
        ['course-footer', '.site-footer'],
      ] as const;
      for (const [name, selector] of sections) {
        await page.locator(selector).screenshot({
          path: join(dir, 'sections', `${name}-${viewport.name}.png`),
        });
      }
    }

    expect(problems).toEqual([]);
    expect(externalRequests).toEqual([]);
  });
}

for (const viewport of viewports) {
  test(`${viewport.name}: /notes loads cleanly and stays inside the viewport`, async ({
    page,
  }) => {
    const { problems, externalRequests } = watchForErrors(page);
    await page.setViewportSize(viewport);
    const response = await page.goto(notesPage.path, {
      waitUntil: 'networkidle',
    });

    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.fonts.check('800 48px Manrope')),
    ).toBe(true);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(notesPage.heading);
    await expect(page.locator('.note')).toHaveCount(noteTitles.length);

    const layout = await getLayout(page);
    expect(layout.overflowing, 'elements past the viewport edge').toEqual([]);
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth);
    expect(layout.heroLogo).toBeNull();
    expectHeader(layout, false);
    expect(layout.navLinks.map((link) => link.current)).toEqual([
      null,
      null,
      'page',
    ]);

    if (process.env.CAPTURE_SCREENSHOTS === '1') {
      await scrollThrough(page);
      const dir = join(process.cwd(), 'screenshots');
      await mkdir(join(dir, 'sections'), { recursive: true });
      await page.screenshot({
        path: join(dir, `notes-${viewport.name}.png`),
        fullPage: true,
      });
      const sections = [
        ['notes-hero', '.page-hero'],
        ['notes-list', '.note-list'],
        ['notes-header', '.site-header'],
        ['notes-footer', '.site-footer'],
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
        await mkdir(join(dir, 'sections'), { recursive: true });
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

  await expect(page).toHaveTitle('Ignisia Labs | Docket, Prepd and free courses');

  const headings = await page.locator('h1, h2, h3').allInnerTexts();
  expect(headings.map(normalize)).toEqual([
    TAGLINE,
    'Products',
    'Docket',
    'Prepd',
    'What we make',
    'About',
    'FAQ',
    'Courses',
    'Contact',
  ]);

  const summary = await page.locator('.hero__lede').innerText();
  expect(normalize(summary)).toContain('Ignisia Labs is a small studio');
  expect(normalize(summary)).toContain(
    'Two tools are live today, plus a free course library.',
  );

  const heroLogo = page.locator('.hero__logo');
  await expect(heroLogo).toHaveAttribute('src', '/brand/logo-full.svg');
  await expect(heroLogo).toHaveAttribute('alt', 'Ignisia Labs');
  await expect(page.locator('.hero__mark')).toHaveCount(0);
  await expect(page.locator('.site-header .brand img')).toHaveAttribute(
    'src',
    '/brand/logo-full.svg',
  );
  await expect(page.locator('.site-nav .header-link')).toHaveText(navLabels);
  await expect(
    page.locator('.site-nav .header-link').nth(0),
  ).toHaveAttribute('href', '#products');
  await expect(
    page.locator('.site-nav .header-link').nth(1),
  ).toHaveAttribute('href', '/courses');
  await expect(
    page.locator('.site-nav .header-link').nth(2),
  ).toHaveAttribute('href', '/notes');
  await expect(page.locator('.site-nav .header-link[aria-current]')).toHaveCount(
    0,
  );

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
  const valuesText = normalize(await page.locator('.values').innerText());
  expect(valuesText).toContain('small businesses and everyday people');
  expect(valuesText).toContain('booking and client payments with Docket');
  expect(valuesText).toContain('meal planning with Prepd');
  expect(valuesText).toContain('free courses');
  expect(valuesText).toContain('no dark patterns');
  expect(valuesText.toLowerCase()).not.toContain('pantry');

  const aboutText = normalize(await page.locator('#about').innerText());
  expect(aboutText).toContain('small software studio');
  expect(aboutText).toContain('small businesses and everyday people');
  expect(aboutText).toContain('Docket and Prepd are our own products');
  expect(aboutText).toContain('free courses');
  expect(aboutText).toContain('No dark patterns.');
  await expect(page.locator('#about .about__columns p')).toHaveCount(2);

  // The Courses teaser links to the library on this site and says it is live.
  const teaser = page.locator('#courses');
  await expect(teaser.locator('.status')).toHaveText('Live');
  const teaserText = normalize(await teaser.innerText());
  expect(teaserText).toContain('Eight interactive courses are live on this site');
  expect(teaserText).toContain('free to read with no account');
  expect(teaserText).not.toContain('Coming soon');
  expect(teaserText).not.toContain(OLD_COURSES_HOST);
  await expect(teaser.locator('.teaser__panel')).toHaveAttribute(
    'data-reveal',
    '',
  );
  await expect(teaser.locator('.button')).toHaveAttribute('href', '/courses');
  await expect(teaser.locator('.button')).toContainText('Browse the courses');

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

  await expect(page.locator('.contact__address')).toHaveText(CONTACT);
  await expect(page.locator('.contact__address')).toHaveAttribute(
    'href',
    CONTACT_HREF,
  );
  await expect(page.locator('.site-footer__contact')).toHaveText(CONTACT);
  await expect(page.locator('.site-footer__contact')).toHaveAttribute(
    'href',
    CONTACT_HREF,
  );
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(2);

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
  ).toEqual(footerHrefs(true));

  const documentHtml = await page.content();
  expect(documentHtml).not.toContain('\u2014');

  const images = page.locator('img');
  await expect(images).toHaveCount(3);
  await page.locator('.site-footer').scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    Array.from(document.images).every(
      (image) => image.complete && image.naturalWidth > 0,
    ),
  );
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
  await expect(
    page.locator('head meta[name="google-site-verification"]'),
  ).toHaveAttribute(
    'content',
    'wi35HdNkTbAKnbXn3YPhPClCXAeUoveByfl23wsBa6k',
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${SITE_URL}/`,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'Ignisia Labs | Docket, Prepd and free courses',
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
    'SoftwareApplication',
    'SoftwareApplication',
    'WebSite',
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
  expect(JSON.stringify(faqPage)).not.toContain('placeholder');

  expect(problems).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('courses library index lists all eight courses with links and metadata', async ({
  page,
}) => {
  const { problems, externalRequests } = watchForErrors(page);
  const response = await page.goto(coursesPage.path, {
    waitUntil: 'networkidle',
  });
  expect(response?.status()).toBe(200);
  await page.evaluate(() => document.fonts.ready);

  await expect(page).toHaveTitle(coursesPage.title);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(coursesPage.heading);
  await expect(page.locator('.page-hero .status')).toHaveText('Live');

  const headings = await page.locator('h1, h2, h3').allInnerTexts();
  expect(headings.map(normalize)).toEqual([
    coursesPage.heading,
    'The eight courses',
    ...courses.map((course) => course.title),
    'How a course works',
    'Learn one idea',
    'Prove you can use it',
    'Finish with a result',
    'Free to read',
  ]);

  const heroText = normalize(await page.locator('.page-hero').innerText());
  expect(heroText).toContain(
    'Practical, short, interactive courses for people building software on their own.',
  );
  expect(heroText).toContain('Eight courses are live and free to read');
  expect(heroText).toContain('no account and no forms');
  expect(heroText).not.toContain('Coming soon');

  await expect(page.locator('.course')).toHaveCount(courses.length);
  expect(
    (await page.locator('.course__name a').allInnerTexts()).map(normalize),
  ).toEqual(courses.map((course) => course.title));
  expect(
    await page
      .locator('.course__name a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ).toEqual(courses.map((course) => `/courses/${course.slug}/`));
  expect(
    (await page.locator('.course__detail').allInnerTexts()).map(normalize),
  ).toEqual(courses.map((course) => course.promise));
  expect(
    await page
      .locator('.course__num')
      .evaluateAll((numbers) => numbers.map((number) => number.textContent)),
  ).toEqual(['01', '02', '03', '04', '05', '06', '07', '08']);
  expect(
    await page
      .locator('.course .text-link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ).toEqual(courses.map((course) => `/courses/${course.slug}/`));

  const bodyText = normalize(await page.locator('main').innerText());
  expect(bodyText).not.toContain('\u2014');
  expect(bodyText).not.toContain(OLD_COURSES_HOST);
  expect(bodyText).not.toContain('placeholder');
  expect(bodyText).not.toMatch(/[$€£]\s?\d/);
  expect(bodyText.toLowerCase()).not.toContain('enrol now');
  expect(await page.locator('form').count()).toBe(0);

  const contactLink = page.locator('.news-panel .courses__contact');
  await expect(contactLink).toHaveText(CONTACT);
  await expect(contactLink).toHaveAttribute('href', CONTACT_HREF);
  await expect(page.locator('.site-footer__contact')).toHaveAttribute(
    'href',
    CONTACT_HREF,
  );
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(2);

  await expect(page.locator('.site-nav .header-link')).toHaveText(navLabels);
  expect(
    await page
      .locator('.site-nav .header-link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ).toEqual(navHrefs(false));
  await expect(
    page.locator('.site-nav .header-link').nth(1),
  ).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.site-nav .header-link[aria-current]')).toHaveCount(
    1,
  );

  const footerLegal = page.locator('.site-footer__legal a');
  await expect(footerLegal).toHaveText(footerLabels);
  expect(
    await footerLegal.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    ),
  ).toEqual(footerHrefs(false));
  await expect(page.locator('.site-footer__links a')).toHaveCount(2);

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    coursesPage.description,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${SITE_URL}${coursesPage.path}`,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    `${SITE_URL}${coursesPage.path}`,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    coursesPage.title,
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
  expect(graph.map((node) => node['@type'])).toEqual([
    'Organization',
    'WebSite',
  ]);

  expect(await page.context().cookies()).toEqual([]);
  expect(problems).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('course page shows lessons, works interactively and links its research and templates', async ({
  page,
}) => {
  const { problems, externalRequests } = watchForErrors(page);
  const basePath = `/courses/${firstCourse.slug}/`;
  const response = await page.goto(basePath, { waitUntil: 'networkidle' });
  expect(response?.status()).toBe(200);
  await page.evaluate(() => document.fonts.ready);

  const lessonTotal = firstCourse.modules.reduce(
    (sum, mod) => sum + mod.lessons.length,
    0,
  );

  await expect(page).toHaveTitle(
    `${firstCourse.title} | Ignisia Labs`,
  );
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(firstCourse.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    firstCourse.promise,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${SITE_URL}${basePath}`,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    `${SITE_URL}${basePath}`,
  );

  await expect(page.locator('.lesson')).toHaveCount(lessonTotal);
  await expect(page.locator('[data-module]')).toHaveCount(
    firstCourse.modules.length,
  );
  await expect(page.locator('.quiz-card')).toHaveCount(
    firstCourse.modules.length,
  );

  const templateItems = page.locator('.template-item');
  await expect(templateItems).toHaveCount(firstCourse.templates.length);
  expect(
    await templateItems.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    ),
  ).toEqual(firstCourse.templates.map((template) => template.path));
  for (const template of firstCourse.templates) {
    expect(template.path.startsWith(`${basePath}templates/`)).toBe(true);
  }
  expect(
    await templateItems.evaluateAll((links) =>
      links.every((link) => link.hasAttribute('download')),
    ),
  ).toBe(true);

  await expect(
    page.locator('.lesson-sources .research-link').first(),
  ).toHaveAttribute('href', `${basePath}research/#sources-list`);
  await expect(page.locator('#sources a.button')).toHaveAttribute(
    'href',
    `${basePath}research/`,
  );

  // Header and footer come from the shared Ignisia Labs site components.
  await expect(page.locator('.site-nav .header-link')).toHaveText(navLabels);
  await expect(page.locator('.site-footer__legal a')).toHaveText(footerLabels);
  await expect(page.locator('.site-header .brand img')).toHaveAttribute(
    'src',
    '/brand/logo-full.svg',
  );

  // Progress: ticking a lesson updates the label and saves in this browser.
  const steps = Number(await page.locator('[data-course-page]').getAttribute('data-total'));
  expect(steps).toBeGreaterThan(lessonTotal);
  await expect(page.locator('[data-course-progress-label]')).toHaveText(
    `0 of ${steps} steps done`,
  );
  const firstLesson = firstCourse.modules[0].lessons[0];
  await page.locator(`input[data-lesson="${firstLesson.id}"]`).check();
  await expect(page.locator('[data-course-progress-label]')).toContainText(
    `1 of ${steps} steps done`,
  );
  const saved = await page.evaluate(() =>
    localStorage.getItem('ignisia-progress:offline-first-web-apps'),
  );
  expect(saved).toBeTruthy();
  expect(JSON.parse(saved!).lessons[firstLesson.id]).toBe(true);

  // Quiz: checking with no answer gives a hint, a correct set passes.
  const firstQuiz = page.locator('.quiz-card').first();
  await firstQuiz.locator('[data-quiz-check]').click();
  await expect(firstQuiz.locator('[data-q-feedback]').first()).toContainText(
    'Choose an answer first.',
  );
  for (const question of await firstQuiz.locator('[data-question]').all()) {
    const answer = await question.getAttribute('data-answer');
    await question.locator(`input[type="radio"][value="${answer}"]`).check();
  }
  await firstQuiz.locator('[data-quiz-check]').click();
  await expect(firstQuiz.locator('[data-quiz-status]')).toContainText(
    'Quiz passed',
  );

  const mainHtml = await page.locator('main').innerHTML();
  expect(mainHtml).not.toContain('\u2014');
  expect(mainHtml).not.toContain(OLD_COURSES_HOST);
  expect(mainHtml).not.toMatch(/href="(\/research\/|\/templates\/)/);

  const scripts = await page
    .locator('script[src]')
    .evaluateAll((elements) => elements.map((element) => element.getAttribute('src')));
  expect(scripts.length).toBeGreaterThan(0);
  expect(scripts.every((src) => src?.startsWith('/_astro/'))).toBe(true);

  expect(problems).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('every course page, research page and template is served from this site', async ({
  request,
}) => {
  for (const course of courses) {
    const basePath = `/courses/${course.slug}/`;

    const pageResponse = await request.get(basePath);
    expect(pageResponse.status(), basePath).toBe(200);
    const pageHtml = await pageResponse.text();
    expect(pageHtml).toContain(`<h1>${course.title}</h1>`);
    expect(pageHtml).toContain(
      `<link rel="canonical" href="${SITE_URL}${basePath}">`,
    );
    expect(pageHtml).not.toContain(OLD_COURSES_HOST);
    expect(pageHtml).not.toContain('contact@ignisia.labs');
    expect(pageHtml).not.toContain('\u2014');

    expect(course.templates.length).toBeGreaterThanOrEqual(7);
    expect(course.templates.length).toBeLessThanOrEqual(9);
    for (const template of course.templates) {
      expect(template.path.startsWith(`${basePath}templates/`)).toBe(true);
      const templateResponse = await request.get(template.path);
      expect(templateResponse.status(), template.path).toBe(200);
      expect((await templateResponse.body()).length).toBeGreaterThan(0);
    }

    const researchPath = `${basePath}research/`;
    const researchResponse = await request.get(researchPath);
    expect(researchResponse.status(), researchPath).toBe(200);
    const researchHtml = await researchResponse.text();
    expect(researchHtml).toContain('Research note');
    expect((researchHtml.match(/<h1[\s>]/g) ?? []).length, researchPath).toBe(1);
    expect(researchHtml).not.toMatch(/\/templates\/[a-z0-9-]+\/templates\//);
    expect(researchHtml).toContain('id="sources-list"');
    expect(researchHtml).toContain(
      `<link rel="canonical" href="${SITE_URL}${researchPath}">`,
    );
    expect(researchHtml).toContain(`href="${basePath}"`);
    expect(researchHtml).not.toContain(`${OLD_COURSES_HOST}`);
    expect(researchHtml).not.toMatch(/href="(\/research\/|\/templates\/|\.\.\/)/);
    expect(researchHtml).not.toContain('\u2014');
  }
});

test('notes page has accurate content, links and metadata', async ({ page }) => {
  const { problems, externalRequests } = watchForErrors(page);
  const response = await page.goto(notesPage.path, { waitUntil: 'networkidle' });
  expect(response?.status()).toBe(200);
  await page.evaluate(() => document.fonts.ready);

  await expect(page).toHaveTitle(notesPage.title);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(notesPage.heading);

  const headings = await page.locator('h1, h2').allInnerTexts();
  expect(headings.map(normalize)).toEqual([notesPage.heading, ...noteTitles]);

  await expect(page.locator('.note')).toHaveCount(noteTitles.length);
  await expect(page.locator('.note__date')).toHaveText(
    noteTitles.map(() => 'December 31, 2026'),
  );
  expect(
    await page
      .locator('.note__date')
      .evaluateAll((dates) => dates.map((date) => date.getAttribute('datetime'))),
  ).toEqual(noteTitles.map(() => '2026-12-31'));

  const noteTexts = (await page.locator('.note').allInnerTexts()).map(normalize);
  expect(noteTexts[0]).toContain('/courses');
  expect(noteTexts[0]).toContain('free to read');
  expect(noteTexts[0]).toContain('no account');
  expect(noteTexts[0]).toContain('research page');
  expect(noteTexts[0]).toContain('templates');
  expect(noteTexts[0]).not.toMatch(/[$€£]\s?\d/);
  expect(noteTexts[0]).not.toContain(OLD_COURSES_HOST);

  expect(noteTexts[1]).toContain('$9 per month or $70 per year');
  expect(noteTexts[1]).toContain('14-day free trial');
  expect(noteTexts[1]).toContain('$5 per month');
  expect(noteTexts[1]).toContain('$10 per month');
  expect(noteTexts[1]).toContain('$2 per month');
  expect(noteTexts[1]).toContain('$20 per month');
  expect(noteTexts[1]).toContain('one clear price');

  expect(noteTexts[2]).toContain('Prepd is free');
  expect(noteTexts[2]).toContain('no paywalled features');
  expect(noteTexts[2]).toContain('no paid tier');

  expect(noteTexts[3]).toContain('plain static site');
  expect(noteTexts[3]).toContain('no accounts');
  expect(noteTexts[3]).toContain('no tracking script');
  expect(noteTexts[3]).toContain('sets no cookies');
  expect(noteTexts[3]).toContain(CONTACT);

  const noteLinks = page.locator('.note .text-link');
  await expect(noteLinks).toHaveCount(4);
  expect(
    await noteLinks.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    ),
  ).toEqual([
    coursesPage.path,
    products[0].url,
    products[1].url,
    CONTACT_HREF,
  ]);
  expect(
    await noteLinks.evaluateAll((links) =>
      links.map((link) => link.getAttribute('target')),
    ),
  ).toEqual([null, '_blank', '_blank', null]);
  expect(
    await noteLinks.evaluateAll((links) =>
      links.map((link) => link.getAttribute('rel')),
    ),
  ).toEqual([null, 'noopener noreferrer', 'noopener noreferrer', null]);

  const bodyText = normalize(await page.locator('main').innerText());
  expect(bodyText).not.toContain('\u2014');
  expect(bodyText).not.toContain(OLD_COURSES_HOST);
  expect(bodyText).not.toContain('placeholder');
  expect(await page.locator('form').count()).toBe(0);
  await expect(page.locator('.site-footer__contact')).toHaveAttribute(
    'href',
    CONTACT_HREF,
  );
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(2);

  await expect(page.locator('.site-nav .header-link')).toHaveText(navLabels);
  expect(
    await page
      .locator('.site-nav .header-link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ).toEqual(navHrefs(false));
  await expect(
    page.locator('.site-nav .header-link').nth(2),
  ).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.site-nav .header-link[aria-current]')).toHaveCount(
    1,
  );

  const footerLegal = page.locator('.site-footer__legal a');
  await expect(footerLegal).toHaveText(footerLabels);
  expect(
    await footerLegal.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    ),
  ).toEqual(footerHrefs(false));

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    notesPage.description,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${SITE_URL}${notesPage.path}`,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    `${SITE_URL}${notesPage.path}`,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    notesPage.title,
  );
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    notesPage.description,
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
  expect(graph.map((node) => node['@type'])).toEqual([
    'Organization',
    'WebSite',
  ]);

  expect(await page.context().cookies()).toEqual([]);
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
    expect(bodyText).not.toContain('placeholder');
    expect(bodyText).not.toContain('no working inbox');
    expect(bodyText).not.toContain('\u2014');

    const legalContact = page.locator('.legal-contact a');
    await expect(legalContact).toHaveText(CONTACT);
    await expect(legalContact).toHaveAttribute('href', CONTACT_HREF);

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
      expect(bodyText).toContain('local storage');
    }

    if (legalPage.path === '/cookies') {
      expect(bodyText).toContain('This website sets no cookies.');
      expect(bodyText).toContain('Cloudflare Pages');
      expect(bodyText).toContain('IP address');
      expect(bodyText).toContain('request time');
      expect(bodyText).toContain('user agent');
      expect(sectionTitles).toContain('Course progress in your browser');
      expect(bodyText).toContain('local storage');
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
      expect(bodyText).toContain('Docket is a paid tool');
      expect(bodyText).toContain('Ignisia Courses are free to read on this website.');
      expect(bodyText).not.toContain('does not state a price');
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
    ).toEqual(footerHrefs(false));
    await expect(page.locator('.site-footer__links a')).toHaveCount(2);
    await expect(page.locator('.site-footer__contact')).toHaveText(CONTACT);
    await expect(page.locator('.site-footer__contact')).toHaveAttribute(
      'href',
      CONTACT_HREF,
    );
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(2);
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
    expect(graph.map((node) => node['@type'])).toEqual([
    'Organization',
    'WebSite',
  ]);
    expect(graph[0]).toMatchObject({
      name: 'Ignisia Labs',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      sameAs: [],
    });
  }

  expect(problems).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('no placeholder contact or old courses domain remains on key pages', async ({
  page,
}) => {
  const targets = [
    '/',
    '/courses',
    '/notes',
    ...legalPages.map((legalPage) => legalPage.path),
    `/courses/${firstCourse.slug}/`,
    `/courses/${firstCourse.slug}/research/`,
  ];
  const banned = [
    OLD_COURSES_HOST,
    'contact@ignisia.labs',
    'placeholder until',
    'no working inbox',
    'no price is listed',
    'check the Docket site',
    'does not state a price',
    'ignisialabs@gmail.com',
    'outlook.com',
    'outlook.',
    'hotmail.com',
    'coming soon',
  ];

  for (const target of targets) {
    const response = await page.goto(target, { waitUntil: 'domcontentloaded' });
    expect(response?.status(), target).toBe(200);
    const html = (await page.content()).toLowerCase();
    for (const phrase of banned) {
      expect(html, `${phrase} on ${target}`).not.toContain(phrase);
    }
  }
});

test('static assets, crawler files and sitemap are present', async ({
  request,
}) => {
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

  const coursePaths = courses.flatMap((course) => [
    `/courses/${course.slug}/`,
    `/courses/${course.slug}/research/`,
  ]);

  for (const path of [
    '/',
    coursesPage.path,
    notesPage.path,
    ...coursePaths,
    ...legalPages.map((page) => page.path),
  ]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }

  const ogImage = await (await request.get('/og-image.png')).body();
  expect(ogImage.subarray(1, 4).toString('ascii')).toBe('PNG');
  expect(ogImage.readUInt32BE(16)).toBe(1200);
  expect(ogImage.readUInt32BE(20)).toBe(630);

  const notFound = await request.get('/404.html');
  expect(notFound.status()).toBe(200);
  const notFoundHtml = await notFound.text();
  expect(notFoundHtml).toContain('Page not found');
  expect(notFoundHtml).toContain('<meta name="robots" content="noindex">');

  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-agent: *');
  expect(robots).toContain('Allow: /');
  expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  const locations = sitemap.match(/<loc>[^<]+<\/loc>/g) ?? [];
  expect(locations).toEqual(
    [
      '/',
      coursesPage.path,
      ...coursePaths,
      notesPage.path,
      ...legalPages.map((page) => page.path),
    ].map((path) => `<loc>${SITE_URL}${path}</loc>`),
  );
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
    const logo = document.querySelector('.hero__logo');
    const title = document.querySelector('.hero__title');
    if (!logo || !title) throw new Error('Missing hero elements');
    return {
      logo: getComputedStyle(logo).animationName,
      title: getComputedStyle(title).animationName,
    };
  });
  expect(animations).toEqual({ logo: 'rise-in', title: 'rise-in' });

  const teaser = page.locator('#courses .teaser__panel');
  await expect(teaser).not.toHaveAttribute('data-revealed', '');
  await teaser.scrollIntoViewIfNeeded();
  await expect(teaser).toHaveAttribute('data-revealed', '');
  await expect(teaser).toHaveCSS('opacity', '1');

  const product = page.locator('.product').first();
  await product.scrollIntoViewIfNeeded();
  await expect(product).toHaveAttribute('data-revealed', '');
  const dotAnimation = await product
    .locator('.status__dot')
    .evaluate((element) => getComputedStyle(element, '::after').animationName);
  expect(dotAnimation).toBe('dot-ping');

  await page.goto(coursesPage.path, { waitUntil: 'networkidle' });
  const course = page.locator('.course').first();
  await expect(course).not.toHaveAttribute('data-revealed', '');
  await course.scrollIntoViewIfNeeded();
  await expect(course).toHaveAttribute('data-revealed', '');
  await expect(course).toHaveCSS('opacity', '1');

  await page.goto(notesPage.path, { waitUntil: 'networkidle' });
  const note = page.locator('.note').last();
  await expect(note).not.toHaveAttribute('data-revealed', '');
  await note.scrollIntoViewIfNeeded();
  await expect(note).toHaveAttribute('data-revealed', '');
  await expect(note).toHaveCSS('opacity', '1');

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
    const hero = document.querySelector('.hero__logo');
    const title = document.querySelector('.hero__title');
    const teaserElement = document.querySelector('#courses .teaser__panel');
    const button = document.querySelector('.product .button');
    if (!hero || !title || !teaserElement || !button) {
      throw new Error('Missing elements');
    }
    const teaserStyle = getComputedStyle(teaserElement);
    const buttonStyle = getComputedStyle(button);
    return {
      heroAnimation: getComputedStyle(hero).animationName,
      titleAnimation: getComputedStyle(title).animationName,
      teaserOpacity: teaserStyle.opacity,
      teaserAnimation: teaserStyle.animationName,
      buttonTransitionDuration: buttonStyle.transitionDuration,
    };
  });
  expect(reducedStyles.heroAnimation).toBe('none');
  expect(reducedStyles.titleAnimation).toBe('none');
  expect(reducedStyles.teaserOpacity).toBe('1');
  expect(reducedStyles.teaserAnimation).toBe('none');
  expect(reducedStyles.buttonTransitionDuration).toBe('0s');

  await reducedPage.locator('#courses .teaser__panel').scrollIntoViewIfNeeded();
  await expect(
    reducedPage.locator('#courses .teaser__panel'),
  ).toHaveCSS('opacity', '1');
  await reducedPage.locator('.site-footer').scrollIntoViewIfNeeded();
  await reducedPage.waitForLoadState('networkidle');

  await reducedPage.goto(coursesPage.path, { waitUntil: 'networkidle' });
  const reducedCourse = reducedPage.locator('.course').first();
  await reducedCourse.scrollIntoViewIfNeeded();
  await expect(reducedCourse).toHaveCSS('opacity', '1');
  expect(
    await reducedCourse.evaluate(
      (element) => getComputedStyle(element).animationName,
    ),
  ).toBe('none');
  await reducedPage.locator('.site-footer').scrollIntoViewIfNeeded();
  await reducedPage.waitForLoadState('networkidle');

  await reducedPage.goto(`/courses/${firstCourse.slug}/`, {
    waitUntil: 'networkidle',
  });
  const reducedLesson = reducedPage.locator('.lesson').first();
  await reducedLesson.scrollIntoViewIfNeeded();
  await expect(reducedLesson).toHaveCSS('opacity', '1');
  const fillTransition = await reducedPage
    .locator('.progress-fill')
    .first()
    .evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(fillTransition).toBe('0s');

  expect(reducedWatch.problems).toEqual([]);
  expect(reducedWatch.externalRequests).toEqual([]);
  await reduced.close();

  expect(problems).toEqual([]);
  expect(externalRequests).toEqual([]);
});
