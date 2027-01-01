import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import {
  BASE_ORIGIN,
  TAGLINE,
  CONTACT,
  CONTACT_HREF,
  OLD_COURSES_HOST,
  SITE_URL,
  courses,
  coursesPage,
  faq,
  firstCourse,
  footerHrefs,
  footerLabels,
  getLayout,
  legalPages,
  navHrefs,
  navLabels,
  normalize,
  notesPage,
  noteTitles,
  pointTitles,
  products,
  scrollThrough,
  watchForErrors,
} from './helpers';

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
    'RustPaper',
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

  await expect(page.locator('.product')).toHaveCount(3);
  await expect(page.locator('.product__copy')).toHaveText(
    products.map((product) => product.summary),
  );
  await expect(page.locator('.product .button')).toHaveText([
    'Open Docket (opens in a new tab)',
    'Open Prepd (opens in a new tab)',
    'Open RustPaper (opens in a new tab)',
  ]);

  for (const [index, product] of products.entries()) {
    const button = page.locator('.product .button').nth(index);
    await expect(button).toHaveAttribute('href', product.url);
    await expect(button).toHaveAttribute('target', '_blank');
    await expect(button).toHaveAttribute('rel', 'noopener noreferrer');
  }

  // Docket has no open-source label. Prepd and RustPaper do, with GitHub links.
  await expect(page.locator('.product').nth(0).locator('.product__foss')).toHaveCount(0);
  await expect(page.locator('.product').nth(1).locator('.product__foss')).toContainText(
    'Free and open source (FOSS), MIT license.',
  );
  await expect(page.locator('.product').nth(1).locator('.product__foss a')).toHaveAttribute(
    'href',
    'https://github.com/ignisia-labs-official/prepd',
  );
  await expect(page.locator('.product').nth(2).locator('.product__foss a')).toHaveAttribute(
    'href',
    'https://github.com/ignisia-labs-official/RustPaper',
  );

  // Live status for Docket and Prepd, visible development badge for RustPaper.
  await expect(page.locator('.product .status')).toHaveText([
    'Live',
    'Live',
    'In development',
  ]);
  await expect(
    page.locator('.product').nth(2).locator('.status--coming'),
  ).toHaveCount(1);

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
  expect(aboutText).toContain('Docket, Prepd and RustPaper are our own products');
  expect(aboutText).toContain('RustPaper is an early build in development.');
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
  await expect(page.locator('.site-footer__links a')).toHaveCount(3);
  for (const product of products) {
    await expect(
      page.locator(`.site-footer__links a[href="${product.url}"]`),
    ).toHaveCount(1);
  }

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
  await expect(page.locator('.site-footer__links a')).toHaveCount(3);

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
