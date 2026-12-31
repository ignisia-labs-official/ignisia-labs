import type { APIRoute } from 'astro';
import { coursesPage, legalPages, SITE_URL } from '../content/site';

const paths = ['/', coursesPage.path, ...legalPages.map((page) => page.path)];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
      .map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n  </url>`)
      .join('\n')}\n</urlset>\n`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
