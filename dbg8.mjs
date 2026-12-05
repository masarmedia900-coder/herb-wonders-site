import { chromium } from 'playwright-core';
import { readFileSync } from 'fs';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 200)));
await page.goto(readFileSync('/tmp/purl2.txt', 'utf8').trim(), { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
const f = page.frames().find(fr => fr.url().includes('instinctusercontent')) || page.frames()[1];
// find the locale toggle: list nav buttons
const navBtns = await f.locator('nav button, header button, .hw-nav button').allTextContents();
console.log('nav buttons:', JSON.stringify(navBtns));
// click the exact EN toggle
const en = f.locator('button', { hasText: /^EN$/ }).first();
console.log('en toggle count:', await en.count());
await en.click(); await page.waitForTimeout(900);
console.log('html dir/lang:', await f.locator('html').evaluate(el => el.lang + '/' + el.dir));
const cards = f.locator('.hw-catc');
console.log('en cards:', await cards.count());
await cards.nth(2).scrollIntoViewIfNeeded(); await page.waitForTimeout(400);
await cards.nth(2).click(); await page.waitForTimeout(700);
const res = await cards.nth(2).evaluate(el => {
  const next = el.nextElementSibling;
  return { inline: !!(next && next.classList.contains('hw-gal')), nextCls: next ? next.className : null };
});
console.log('en gallery inline:', JSON.stringify(res));
console.log('gal count:', await f.locator('.hw-gal').count());
await page.screenshot({ path: '/tmp/h6-engal.png' });
await browser.close(); console.log('done');
