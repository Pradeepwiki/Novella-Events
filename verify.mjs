import { chromium } from 'playwright';
import fs from 'node:fs';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));

await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(6000);
await page.screenshot({ path: 'E:/replica/_reverse-engineering/replica-desktop-fold.png' });
await page.screenshot({ path: 'E:/replica/_reverse-engineering/replica-desktop-full.png', fullPage: true });

const probe = await page.evaluate(() => {
  const h1 = document.querySelector('h1');
  const c = h1 && getComputedStyle(h1);
  const r = h1 && h1.getBoundingClientRect();
  const imgs = [...document.querySelectorAll('img')];
  return {
    theme: document.documentElement.getAttribute('data-theme'),
    bodyBg: getComputedStyle(document.body).backgroundColor,
    h1: h1 ? {
      font: `${c.fontFamily} | ${c.fontSize} / ${c.fontWeight} / ${c.lineHeight} / ls:${c.letterSpacing}`,
      color: c.color,
      rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
      text: h1.innerText,
    } : null,
    imgCount: imgs.length,
    firstSection: document.querySelector('section')?.innerText?.slice(0, 400),
  };
});
fs.writeFileSync('E:/replica/_reverse-engineering/replica-probe.json', JSON.stringify({ probe, errors }, null, 2));
console.log(JSON.stringify({ probe, errors }, null, 2));
await browser.close();
