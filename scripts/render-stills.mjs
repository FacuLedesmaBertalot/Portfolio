import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { detailPlaces, scenePlaces } from '../apps/web/src/data/scene/places.ts';
import { PHONE_QUERY } from '../apps/web/src/lib/ui/phone.ts';

const base = process.argv[2] ?? 'http://localhost:5173';
const out = new URL('../apps/web/public/scenes/', import.meta.url);
const viewport = { width: 430, height: 932 };
const navbar = 64;
const heights = {
  band: Math.round(viewport.width * 0.75),
  strip: viewport.width,
  tall: Math.round(viewport.width * 1.25),
};
const pages = [
  { path: '/es', ready: '#contact', places: scenePlaces },
  { path: '/es/projects/smg', ready: '#main', places: detailPlaces },
];

async function toWebp(encoder, png) {
  return encoder.evaluate(async (data) => {
    const source = await (await fetch(`data:image/png;base64,${data}`)).blob();
    const bitmap = await createImageBitmap(source);
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    canvas.getContext('2d').drawImage(bitmap, 0, 0);
    const blob = await canvas.convertToBlob({ type: 'image/webp', quality: 0.82 });
    const bytes = new Uint8Array(await blob.arrayBuffer());
    return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''));
  }, png.toString('base64'));
}

async function openLiveScenes(browser, theme) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 2.5,
    colorScheme: theme,
    reducedMotion: 'reduce',
  });
  await context.addInitScript((query) => {
    const native = window.matchMedia.bind(window);
    window.matchMedia = (asked) => native(asked === query ? 'not all' : asked);
  }, PHONE_QUERY);
  return context;
}

async function capture(page, encoder, { section, still }, theme) {
  await page.evaluate(
    ([id, offset]) => {
      const box = document.getElementById(id)?.getBoundingClientRect();
      const top = box ? box.top + window.scrollY - offset : 0;
      window.scrollTo({ top, behavior: 'instant' });
    },
    [section, navbar],
  );
  await page.waitForTimeout(2500);
  const height = heights[still];
  const y = still === 'band' ? viewport.height - height : navbar;
  const png = await page.screenshot({ clip: { x: 0, y, width: viewport.width, height } });
  const file = `${section}-${theme}.webp`;
  const webp = Buffer.from(await toWebp(encoder, png), 'base64');
  await writeFile(new URL(file, out), webp);
  console.log(`${file} ${String(Math.round(webp.length / 1024))} KB`);
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const encoder = await browser.newPage();

for (const theme of ['light', 'dark']) {
  const context = await openLiveScenes(browser, theme);
  for (const { path, ready, places } of pages) {
    const page = await context.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.locator(ready).waitFor({ state: 'attached' });
    await page.addStyleTag({ content: 'header, main, footer { visibility: hidden !important }' });
    for (const place of places) await capture(page, encoder, place, theme);
    await page.close();
  }
  await context.close();
}

await browser.close();
