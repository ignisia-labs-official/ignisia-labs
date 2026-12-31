// Regenerates icons and the Open Graph image from the real brand SVGs.
// Usage: npm run assets (run `npx playwright install chromium` once first).

import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import pngToIco from 'png-to-ico';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const publicDir = join(root, 'public');
const brandDir = join(publicDir, 'brand');

const markSvg = await readFile(join(brandDir, 'mark.svg'), 'utf8');
const logoSvg = await readFile(join(brandDir, 'logo-full.svg'), 'utf8');
const font = await readFile(
  join(publicDir, 'fonts', 'manrope-latin-wght-normal.woff2'),
);

// Crop the real mark to its artwork, then scale it for each icon tile.
const trimmedMark = await sharp(Buffer.from(markSvg))
  .trim({ threshold: 12 })
  .png()
  .toBuffer();

async function makeIcon(size, markHeight, cornerRadius = 0) {
  const mark = await sharp(trimmedMark)
    .resize({ height: markHeight })
    .png()
    .toBuffer();

  const plate = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
      `<rect width="${size}" height="${size}" rx="${cornerRadius}" fill="#FFFFFF"/>` +
      `</svg>`,
  );

  return sharp(plate)
    .composite([{ input: mark, gravity: 'center' }])
    .png()
    .toBuffer();
}

// favicon.svg keeps the original mark geometry inside a paper-white tile.
const markInner = markSvg
  .replace(/^[\s\S]*?<svg[^>]*>/, '')
  .replace(/<\/svg>\s*$/, '');
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<rect width="512" height="512" rx="112" fill="#FFFFFF"/>
${markInner}
</svg>
`;
await writeFile(join(publicDir, 'favicon.svg'), faviconSvg);

// Small favicons get a rounded tile so the mark also shows on dark tab bars.
const favicon16 = await makeIcon(16, 13, 3.5);
const favicon32 = await makeIcon(32, 26, 7);

await writeFile(join(publicDir, 'favicon-32x32.png'), favicon32);
await writeFile(
  join(publicDir, 'favicon.ico'),
  await pngToIco([favicon16, favicon32]),
);

// Apple touch icons are square and opaque; iOS applies its own mask.
await writeFile(
  join(publicDir, 'apple-touch-icon.png'),
  await makeIcon(180, 146),
);

// Open Graph card: real logo lockup plus the tagline set in Manrope.
const fontData = font.toString('base64');
const ogHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      @font-face {
        font-family: 'Manrope';
        src: url(data:font/woff2;base64,${fontData}) format('woff2');
        font-weight: 200 800;
        font-style: normal;
      }
      * { box-sizing: border-box; }
      html, body { margin: 0; width: 1200px; height: 630px; background: #ffffff; color: #111111; }
      body { font-family: 'Manrope', sans-serif; }
      .frame {
        width: 1200px;
        height: 630px;
        padding: 72px 80px 68px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
      }
      .logo svg { display: block; width: 342px; height: auto; }
      .spark { width: 64px; height: 6px; margin-bottom: 30px; background: #D9772B; }
      .tagline {
        margin: 0;
        font-size: 88px;
        font-weight: 800;
        line-height: 0.99;
        letter-spacing: -0.055em;
      }
      .tagline span { color: #D9772B; }
    </style>
  </head>
  <body>
    <div class="frame">
      <div class="logo">${logoSvg}</div>
      <div>
        <div class="spark"></div>
        <p class="tagline">From the first spark<br />to a finished tool<span>.</span></p>
      </div>
    </div>
  </body>
</html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(ogHtml, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const screenshot = await page.screenshot({
    type: 'png',
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  });

  // The card is mostly flat ink, paper and flame, so a small palette is lossless
  // to the eye and cuts the file to roughly half its size.
  await sharp(screenshot)
    .png({
      compressionLevel: 9,
      palette: true,
      colors: 32,
      dither: 0,
      quality: 100,
    })
    .toFile(join(publicDir, 'og-image.png'));
} finally {
  await browser.close();
}

console.log(
  'Generated favicon.ico, favicon.svg, favicon-32x32.png, apple-touch-icon.png and og-image.png.',
);
