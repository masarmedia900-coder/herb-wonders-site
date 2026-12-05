import { chromium } from 'playwright-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 200)));
await page.goto(process.argv[2], { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
await page.screenshot({ path: '/tmp/h4-hero.png' });
const f = page.frames().find(fr => fr.url().includes('instinctusercontent')) || page.frames()[1];
await f.click('.hw-lang'); await page.waitForTimeout(700);
await page.screenshot({ path: '/tmp/h4-en.png' });
await f.click('.hw-lang'); await page.waitForTimeout(400);
// scroll nav state
await f.locator('#markets').scrollIntoViewIfNeeded(); await page.waitForTimeout(600);
await page.evaluate(() => window.scrollBy(0, 300)); await page.waitForTimeout(500);
await page.screenshot({ path: '/tmp/h4-scrolled.png' });
await browser.close(); console.log('done');
