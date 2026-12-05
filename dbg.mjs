import { chromium } from 'playwright-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage();
page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE:', m.text().slice(0, 400)); });
page.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 600)));
await page.goto(process.argv[2], { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);
await browser.close();
