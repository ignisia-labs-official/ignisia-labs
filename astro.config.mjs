import { defineConfig } from 'astro/config';

// Static output only. The build writes plain files to dist/ for Cloudflare Pages.
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
});
