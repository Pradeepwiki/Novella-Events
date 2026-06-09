import { chromium } from 'playwright';
import fs from 'node:fs';

const URL = 'https://www.motionin.design/gallery/portfolio-photographer';
const OUT = 'E:/replica/_reverse-engineering';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});
const page = await ctx.newPage();

// collect every network response that looks like an image/video
const assets = new Set();
page.on('response', (r) => {
  const u = r.url();
  if (/\.(webp|jpg|jpeg|png|avif|mp4|webm|svg)(\?|$)/i.test(u)) assets.add(u);
});

await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
// let the reel hydrate + animate a bit
await page.waitForTimeout(6000);

// 1. full page screenshot
await page.screenshot({ path: `${OUT}/shot-desktop-full.png`, fullPage: true });
// 2. above-the-fold
await page.screenshot({ path: `${OUT}/shot-desktop-fold.png` });

// 3. dump the live hero / first-section DOM
const heroHTML = await page.evaluate(() => {
  const main = document.querySelector('main');
  return main ? main.outerHTML : document.body.outerHTML;
});
fs.writeFileSync(`${OUT}/rendered-main.html`, heroHTML);

// 4. computed styles + geometry of key nodes
const probe = await page.evaluate(() => {
  const pick = (el) => {
    if (!el) return null;
    const c = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName,
      cls: el.className?.toString?.() ?? '',
      rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
      font: `${c.fontFamily} | ${c.fontSize} / ${c.fontWeight} / ${c.lineHeight} / ls:${c.letterSpacing}`,
      color: c.color,
      bg: c.backgroundColor,
    };
  };
  const all = [...document.querySelectorAll('h1,h2,p,img,canvas,section,button,a')];
  const imgs = [...document.querySelectorAll('img')].map((i) => ({
    src: i.currentSrc || i.src,
    w: i.naturalWidth, h: i.naturalHeight,
    rect: (() => { const r = i.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; })(),
  }));
  const canvases = [...document.querySelectorAll('canvas')].map((c) => {
    const r = c.getBoundingClientRect();
    return { w: c.width, h: c.height, rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } };
  });
  return {
    h1: pick(document.querySelector('h1')),
    firstSectionText: document.querySelector('section')?.innerText?.slice(0, 600) ?? '',
    bodyBg: getComputedStyle(document.body).backgroundColor,
    theme: document.documentElement.getAttribute('data-theme'),
    imgCount: imgs.length,
    imgs,
    canvases,
  };
});
fs.writeFileSync(`${OUT}/probe.json`, JSON.stringify(probe, null, 2));
fs.writeFileSync(`${OUT}/network-assets.json`, JSON.stringify([...assets], null, 2));

// 5. mobile + tablet screenshots
for (const [name, w, h] of [['mobile', 390, 844], ['tablet', 820, 1180]]) {
  const p2 = await ctx.newPage();
  await p2.setViewportSize({ width: w, height: h });
  await p2.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await p2.waitForTimeout(4000);
  await p2.screenshot({ path: `${OUT}/shot-${name}-full.png`, fullPage: true });
  await p2.close();
}

await browser.close();
console.log('CAPTURE DONE');
console.log('theme=', probe.theme, 'bodyBg=', probe.bodyBg, 'imgs=', probe.imgCount, 'canvases=', probe.canvases.length);
