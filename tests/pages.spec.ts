import { test, expect } from '@playwright/test';
import {
  BASE_ORIGIN,
  EFFECTIVE_DATE,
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
    await expect(page.locator('.site-footer__links a')).toHaveCount(3);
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
