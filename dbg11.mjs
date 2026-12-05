import { chromium } from 'playwright-core';
import { readFileSync } from 'fs';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(readFileSync('/tmp/purl4.txt', 'utf8').trim(), { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
const f = page.frames().find(fr => fr.url().includes('instinctusercontent')) || page;
await f.locator('#company').scrollIntoViewIfNeeded(); await page.waitForTimeout(1000);
const co = await f.locator('#company').innerText();
console.log('capital present:', co.includes('رأس المال') || co.includes('Capital') || co.includes('100,000'));
console.log('rows:', await f.locator('#company .hw-co > div').count());
await page.screenshot({ path: '/tmp/h7-company-ar.png' });
// hero spot check AR
await page.evaluate(() => window.scrollTo(0,0)); await page.waitForTimeout(600);
const hero = await f.locator('.hw-hero').innerText();
console.log('new hero lead:', hero.includes('تصنع الغذاء أو المكملات'));
await browser.close(); console.log('done');
