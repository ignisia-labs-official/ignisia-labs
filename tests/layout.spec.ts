import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import {
  EFFECTIVE_DATE,
  TAGLINE,
  courses,
  coursesPage,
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
  scrollThrough,
  watchForErrors,
  viewports,
  expectHeader,
  CONTACT_HREF,
} from './helpers';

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

    expect(layout.cards).toHaveLength(3);
    if (viewport.width < 900) {
      for (let index = 1; index < layout.cards.length; index += 1) {
        expect(layout.cards[index].top).toBeGreaterThan(
          layout.cards[index - 1].bottom + 8,
        );
      }
    } else {
      expect(layout.cards[1].left).toBeGreaterThan(layout.cards[0].right);
      expect(layout.cards[2].left).toBeGreaterThan(layout.cards[1].right);
      expect(
        Math.abs(layout.cards[0].top - layout.cards[1].top),
      ).toBeLessThanOrEqual(41);
      expect(
        Math.abs(layout.cards[0].top - layout.cards[2].top),
      ).toBeLessThanOrEqual(1);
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
