import { defineConfig } from 'astro/config';

// Static output only. The build writes plain files to dist/ for Cloudflare Pages.
export default defineConfig({
  output: 'static',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
