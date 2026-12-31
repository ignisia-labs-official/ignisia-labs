import { defineConfig } from 'astro/config';
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The site keeps clean file URLs (for example /privacy) for its own pages.
// Course pages live under /courses/<slug>/ and /courses/<slug>/research/, so
// those two kinds of page are written as directory index files after the build.
function courseDirectoryPages() {
  return {
    name: 'ignisia-course-directory-urls',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const coursesDir = join(outDir, 'courses');

        // /courses/<slug>.html -> /courses/<slug>/index.html
        for (const entry of await readdir(coursesDir, { withFileTypes: true })) {
          if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
          const slug = entry.name.slice(0, -'.html'.length);
          const targetDir = join(coursesDir, slug);
          await mkdir(targetDir, { recursive: true });
          await rename(
            join(coursesDir, entry.name),
            join(targetDir, 'index.html'),
          );
        }

        // /courses/<slug>/research.html -> /courses/<slug>/research/index.html
        for (const entry of await readdir(coursesDir, { withFileTypes: true })) {
          if (!entry.isDirectory()) continue;
          const source = join(coursesDir, entry.name, 'research.html');
          try {
            const html = await readFile(source, 'utf8');
            const targetDir = join(coursesDir, entry.name, 'research');
            await mkdir(targetDir, { recursive: true });
            await writeFile(join(targetDir, 'index.html'), html);
            await rm(source);
          } catch {
            // No research file for this folder (for example the templates folder).
          }
        }

        logger.info('Course pages written as /courses/<slug>/ directory URLs.');
      },
    },
  };
}

// Static output only. The build writes plain files to dist/ for Cloudflare Pages.
export default defineConfig({
  output: 'static',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  integrations: [courseDirectoryPages()],
});
