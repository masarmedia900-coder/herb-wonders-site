import { chromium } from 'playwright-core';
import { readFileSync } from 'fs';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const url = process.argv[2] === 'next' ? 'http://localhost:3100/ar' : readFileSync('/tmp/purl3.txt', 'utf8').trim();
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 200)));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
const f = page.frames().find(fr => fr.url().includes('instinctusercontent')) || page;
await page.screenshot({ path: '/tmp/h7-hero-ar.png' });
// farms section
await f.locator('#farms').scrollIntoViewIfNeeded(); await page.waitForTimeout(1200);
await page.screenshot({ path: '/tmp/h7-farms-ar.png' });
const pts = await f.locator('#farms .hw-pt').count();
console.log('farm points:', pts);
// EN
await f.locator('button.hw-lang').click(); await page.waitForTimeout(900);
await page.evaluate(() => window.scrollTo(0,0)); await page.waitForTimeout(600);
await page.screenshot({ path: '/tmp/h7-hero-en.png' });
await f.locator('#farms').scrollIntoViewIfNeeded(); await page.waitForTimeout(1000);
await page.screenshot({ path: '/tmp/h7-farms-en.png' });
// about section EN for buyer copy check
await f.locator('#about').scrollIntoViewIfNeeded(); await page.waitForTimeout(900);
await page.screenshot({ path: '/tmp/h7-about-en.png' });
// mobile AR hero + farms
await f.locator('button.hw-lang').click(); await page.waitForTimeout(800);
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0,0)); await page.waitForTimeout(700);
await page.screenshot({ path: '/tmp/h7-mhero.png' });
await f.locator('#farms').scrollIntoViewIfNeeded(); await page.waitForTimeout(900);
await page.screenshot({ path: '/tmp/h7-mfarms.png' });
const hs = await f.locator('html').evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
console.log('mobile hscroll:', hs.sw, hs.iw, hs.sw <= hs.iw ? 'OK' : 'HSCROLL!');
await browser.close(); console.log('done');
