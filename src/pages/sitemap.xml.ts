import type { APIRoute } from 'astro';
import {
  coursesPage,
  legalPages,
  notesPage,
  SITE_URL,
} from '../content/site';
import { courses } from '../lib/courses';

const coursePaths = courses.flatMap((course) => [
  `${coursesPage.path}/${course.slug}/`,
  `${coursesPage.path}/${course.slug}/research/`,
]);

const paths = [
  '/',
  coursesPage.path,
  ...coursePaths,
  notesPage.path,
  ...legalPages.map((page) => page.path),
];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
      .map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n  </url>`)
      .join('\n')}\n</urlset>\n`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
