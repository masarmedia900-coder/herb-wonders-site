import { chromium } from 'playwright-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 200)));
await page.goto('http://localhost:3100/ar', { waitUntil: 'networkidle' });
await page.waitForTimeout(1800);
const f = page;
const cards = f.locator('.hw-catc');
console.log('cards:', await cards.count());
await cards.nth(0).scrollIntoViewIfNeeded(); await page.waitForTimeout(400);
await cards.nth(0).click(); await page.waitForTimeout(700);
const res = await cards.nth(0).evaluate(el => {
  const next = el.nextElementSibling;
  return { inline: !!(next && next.classList.contains('hw-gal')) };
});
console.log('next ar mobile inline:', JSON.stringify(res));
const hs = await f.locator('html').evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
console.log('next ar 390 hscroll:', hs.sw, hs.iw, hs.sw <= hs.iw ? 'OK' : 'HSCROLL!');
await page.screenshot({ path: '/tmp/h6-next-mgal.png' });
// EN
await page.goto('http://localhost:3100/en', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const ec = f.locator('.hw-catc');
await ec.nth(1).scrollIntoViewIfNeeded(); await ec.nth(1).click(); await page.waitForTimeout(700);
const eres = await ec.nth(1).evaluate(el => {
  const next = el.nextElementSibling;
  return { inline: !!(next && next.classList.contains('hw-gal')) };
});
console.log('next en mobile inline:', JSON.stringify(eres));
await page.screenshot({ path: '/tmp/h6-next-engal.png' });
// desktop
await page.setViewportSize({ width: 1280, height: 900 });
await page.goto('http://localhost:3100/ar', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const dc = f.locator('.hw-catc');
await dc.nth(3).scrollIntoViewIfNeeded(); await dc.nth(3).click(); await page.waitForTimeout(700);
const dres = await dc.nth(3).evaluate(el => {
  const next = el.nextElementSibling;
  return { inline: !!(next && next.classList.contains('hw-gal')) };
});
console.log('next ar desktop inline:', JSON.stringify(dres));
await page.screenshot({ path: '/tmp/h6-next-dgal.png' });
await browser.close(); console.log('done');
