import { chromium } from 'playwright-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 300)));
await page.goto(process.argv[2], { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
await page.screenshot({ path: '/tmp/f-hero.png' });
// interactions: toggle EN, open catalog, faq
const langBtn = page.locator('.hw-lang');
await langBtn.click(); await page.waitForTimeout(600);
await page.screenshot({ path: '/tmp/f-en.png' });
await langBtn.click(); await page.waitForTimeout(400);
await page.locator('#products').scrollIntoViewIfNeeded(); await page.waitForTimeout(900);
await page.screenshot({ path: '/tmp/f-products.png' });
const catBtn = page.locator('.hw-cat-head button');
await catBtn.scrollIntoViewIfNeeded(); await catBtn.click(); await page.waitForTimeout(800);
await page.screenshot({ path: '/tmp/f-catalog.png' });
await page.locator('#markets').scrollIntoViewIfNeeded(); await page.waitForTimeout(900);
await page.screenshot({ path: '/tmp/f-markets.png' });
// mobile pass
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(900);
await page.screenshot({ path: '/tmp/f-mobile.png' });
await browser.close();
console.log('done');
