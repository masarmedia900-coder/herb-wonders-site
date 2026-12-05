import { chromium } from 'playwright-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 200)));
await page.goto(process.argv[2], { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
await page.screenshot({ path: '/tmp/h5-hero.png' });
const f = page.frames().find(fr => fr.url().includes('instinctusercontent')) || page.frames()[1];
await f.locator('.hw-catc').first().scrollIntoViewIfNeeded(); await page.waitForTimeout(900);
// open and close each of the 4 groups, verify card stays visible and gallery appears
const cards = f.locator('.hw-catc');
for (let i = 0; i < 4; i++) {
  await cards.nth(i).click(); await page.waitForTimeout(500);
  const gal = await f.locator('.hw-gal').count();
  const visible = await cards.nth(i).evaluate(el => getComputedStyle(el).opacity);
  console.log('group', i, 'gallery:', gal, 'card opacity:', visible);
  if (i === 2) await page.screenshot({ path: '/tmp/h5-gal.png' });
  await cards.nth(i).click(); await page.waitForTimeout(400);
  console.log('group', i, 'after close, galleries:', await f.locator('.hw-gal').count(), 'opacity:', await cards.nth(i).evaluate(el => getComputedStyle(el).opacity));
}
// FAQ toggle check
await f.locator('.hw-faq-i button').nth(1).scrollIntoViewIfNeeded(); await f.locator('.hw-faq-i button').nth(1).click(); await page.waitForTimeout(400);
console.log('faq open count:', await f.locator('.hw-faq-i.is-open').count());
// mobile
await page.setViewportSize({ width: 390, height: 844 });
await f.locator('.hw-hero').scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
await page.screenshot({ path: '/tmp/h5-mobile.png' });
await cards.nth(1).scrollIntoViewIfNeeded(); await cards.nth(1).click(); await page.waitForTimeout(600);
console.log('mobile gallery:', await f.locator('.hw-gal').count());
await page.screenshot({ path: '/tmp/h5-mgal.png' });
await browser.close(); console.log('done');
