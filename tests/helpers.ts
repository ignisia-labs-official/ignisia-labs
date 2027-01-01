import { test, expect, type Page } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

export const SITE_URL = 'https://ignisia-labs.pages.dev';
export const BASE_ORIGIN = 'http://127.0.0.1:4321';
export const CONTACT = 'goprepd.official@gmail.com';
export const CONTACT_HREF = `mailto:${CONTACT}`;
export const TAGLINE = 'From the first spark to a finished tool.';
export const EFFECTIVE_DATE = 'December 31, 2026';
export const OLD_COURSES_HOST = ['ignisia-courses', 'pages', 'dev'].join('.');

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
export const courses: CourseFixture[] = readdirSync(coursesDir)
  .filter((name) => name.endsWith('.json'))
  .map(
    (name) =>
      JSON.parse(readFileSync(join(coursesDir, name), 'utf8')) as CourseFixture,
  )
  .sort((a, b) => a.number - b.number);

export const firstCourse = courses[0];

export const products = [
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
  {
    name: 'RustPaper',
    summary:
      'Free live wallpapers for Windows 10 and 11, written in Rust. An early build in development: the Windows parts have not been run on Windows yet. Code and releases are on GitHub.',
    url: 'https://github.com/ignisia-labs-official/RustPaper',
  },
];

export const pointTitles = [
  'Small focused tools that do one job properly.',
  'Simple pricing and no dark patterns.',
  'Works on a phone first.',
];

export const coursesPage = {
  path: '/courses',
  title: 'Courses | Ignisia Labs',
  heading: 'Ignisia Courses',
  description:
    'Eight free, interactive courses for people who build software on their own. Short lessons, a research page and templates, with no account needed.',
};

export const notesPage = {
  path: '/notes',
  title: 'Notes | Ignisia Labs',
  heading: 'Notes',
  description:
    'Short studio notes from Ignisia Labs about what it ships and how: the free courses on this site, Docket pricing, Prepd and this plain static site.',
};

export const noteTitles = [
  'The courses are live and free on this site',
  'Docket keeps one clear price',
  'Prepd is free forever, with no paywall',
  'This site is plain on purpose',
];

export const legalPages = [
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

export const faq = [
  {
    question: 'How does a small studio run several products at once?',
    answer:
      'Ignisia Labs has one solo builder, and he builds and runs Docket and Prepd himself, and works on RustPaper, an early open-source build. Each product is kept small and focused on one job, which makes it easier to build, test and look after. The studio stays small on purpose.',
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

export const viewports = [
  { name: 'phone-360', width: 360, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

export const navLabels = ['Products', 'Courses', 'Notes'];
export const navHrefs = (home: boolean) =>
  home ? ['#products', '/courses', '/notes'] : ['/#products', '/courses', '/notes'];

export const footerLabels = [
  'Contact',
  'Courses',
  'Notes',
  'Privacy Policy',
  'Cookie Policy',
  'Terms of Use',
];

export const footerHrefs = (home: boolean) => [
  home ? '#contact' : '/#contact',
  '/courses',
  '/notes',
  '/privacy',
  '/cookies',
  '/terms',
];

export function normalize(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

export function watchForErrors(page: Page) {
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

export async function getLayout(page: Page) {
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

export async function scrollThrough(page: Page) {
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

export function expectHeader(layout: Awaited<ReturnType<typeof getLayout>>, home: boolean) {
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
