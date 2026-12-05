import { chromium } from 'playwright-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 200)));
await page.goto(process.argv[2], { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
const f = page.frames().find(fr => fr.url().includes('instinctusercontent')) || page.frames()[1];
const cards = f.locator('.hw-catc');
await cards.first().scrollIntoViewIfNeeded(); await page.waitForTimeout(900);

// 1) inline placement: gallery element must be the next sibling of the clicked card
for (let i = 0; i < 4; i++) {
  await cards.nth(i).click(); await page.waitForTimeout(600);
  const res = await cards.nth(i).evaluate(el => {
    const next = el.nextElementSibling;
    const gal = next && next.classList.contains('hw-gal');
    let top = null;
    if (gal) {
      const cr = el.getBoundingClientRect(), gr = next.getBoundingClientRect();
      top = { gap: Math.round(gr.top - cr.bottom), galLeft: Math.round(gr.left), cardLeft: Math.round(cr.left) };
    }
    return { gal, top };
  });
  console.log('desktop group', i, JSON.stringify(res));
  await cards.nth(i).click(); await page.waitForTimeout(400);
}
// reopen one for desktop screenshot
await cards.nth(0).click(); await page.waitForTimeout(600);
await page.screenshot({ path: '/tmp/h6-dgal.png' });
await cards.nth(0).click(); await page.waitForTimeout(300);

// horizontal scroll check helper
const hscroll = async (label) => {
  const r = await f.locator('html').evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  console.log(label, 'scrollWidth', r.sw, 'innerWidth', r.iw, r.sw <= r.iw ? 'OK' : 'HSCROLL!');
};

await hscroll('desktop');

// 2) mobile 390px sweep
await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(700);
await page.evaluate(() => window.scrollTo(0,0));
await f.locator('.hw-hero').scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
await page.screenshot({ path: '/tmp/h6-mhero.png' });
await hscroll('mobile-hero');

await cards.nth(1).scrollIntoViewIfNeeded(); await cards.nth(1).click(); await page.waitForTimeout(700);
const mres = await cards.nth(1).evaluate(el => {
  const next = el.nextElementSibling;
  return { inline: next && next.classList.contains('hw-gal') };
});
console.log('mobile inline gallery:', JSON.stringify(mres));
await page.screenshot({ path: '/tmp/h6-mgal.png' });
await hscroll('mobile-gallery');
await cards.nth(1).click(); await page.waitForTimeout(300);

// catalog open on mobile
const catToggle = f.locator('.hw-cat-toggle, button:has-text("37"), button:has-text("٣٧")').first();
if (await catToggle.count()) {
  await catToggle.scrollIntoViewIfNeeded(); await catToggle.click(); await page.waitForTimeout(700);
  await hscroll('mobile-catalog');
  await page.screenshot({ path: '/tmp/h6-mcat.png' });
}
// FAQ + contact
const faqBtn = f.locator('.hw-faq-i button').first();
if (await faqBtn.count()) {
  await faqBtn.scrollIntoViewIfNeeded(); await faqBtn.click(); await page.waitForTimeout(400);
  await hscroll('mobile-faq');
}
const contact = f.locator('.hw-contact, #contact, section:last-of-type').first();
if (await contact.count()) {
  await contact.scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
  await hscroll('mobile-contact');
}

// 3) 360px sweep
await page.setViewportSize({ width: 360, height: 780 });
await page.waitForTimeout(600);
await page.evaluate(() => window.scrollTo(0,0));
await hscroll('360-top');
await cards.nth(0).scrollIntoViewIfNeeded(); await cards.nth(0).click(); await page.waitForTimeout(600);
await hscroll('360-gallery');
await page.screenshot({ path: '/tmp/h6-360.png' });

// also check EN locale quickly at 390
const enBtn = f.locator('button:has-text("EN"), a:has-text("EN")').first();
if (await enBtn.count()) {
  await enBtn.click(); await page.waitForTimeout(800);
  await hscroll('en-390');
  const enCards = f.locator('.hw-catc');
  await enCards.nth(2).scrollIntoViewIfNeeded(); await enCards.nth(2).click(); await page.waitForTimeout(600);
  const enres = await enCards.nth(2).evaluate(el => {
    const next = el.nextElementSibling;
    return { inline: next && next.classList.contains('hw-gal') };
  });
  console.log('en mobile inline gallery:', JSON.stringify(enres));
}

await browser.close(); console.log('done');
