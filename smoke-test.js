const path = require('path');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (e) {
  try {
    ({ chromium } = require('playwright-core'));
  } catch (e2) {
    console.error('Playwright is required: npm install --save-dev playwright');
    process.exit(1);
  }
}

const url = 'file://' + path.join(__dirname, 'index.html');
const CV_URL = 'https://drive.google.com/file/d/1XeK1Z3MHflJkoBzn9X8DOLEs-Xb3Nf45/view?usp=sharing';

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

    await page.goto(url, { waitUntil: 'load' });
    assert(await page.locator('main section').count() === 6, 'expected 6 sections');
    assert(await page.locator('.donut-segment').count() === 4, 'expected 4 donut segments');
    assert(await page.locator('.legend-btn').count() === 5, 'expected 5 legend buttons');
    assert(await page.locator('a[href="' + CV_URL + '"]').count() === 2, 'expected 2 CV links');

    await page.locator('.legend-btn[data-domain-btn="fintech"]').click();
    assert(await page.locator('#donut-count').innerText() === '2', 'fintech count should be 2');
    assert(await page.locator('.project-card:not([hidden])').count() === 2, 'expected 2 visible cards');
    assert(await page.locator('.legend-btn[data-domain-btn="fintech"]').getAttribute('aria-pressed') === 'true', 'legend aria-pressed');

    await page.locator('.legend-btn[data-domain-btn="all"]').click();
    assert(await page.locator('#donut-count').innerText() === '6', 'all count should be 6');
    assert(await page.locator('.project-card:not([hidden])').count() === 6, 'expected 6 visible cards');

    await page.locator('.project-card[data-project="conashop"]').click();
    assert(await page.locator('#overlay.open').count() === 1, 'overlay should open');
    assert(await page.locator('#overlay-title').innerText() === 'Conashop', 'overlay title');
    assert(await page.locator('.overlay-visit').getAttribute('href') === 'https://conashop.com', 'overlay visit link');
    assert(await page.evaluate(() => document.querySelector('.page').inert) === true, 'page should be inert');
    await page.keyboard.press('Escape');
    assert(await page.locator('#overlay.open').count() === 0, 'overlay should close');
    assert(await page.evaluate(() => document.querySelector('.page').inert) === false, 'page should not be inert');
    assert(errors.length === 0, 'console errors: ' + errors.join('; '));
    await page.close();

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await mobile.goto(url, { waitUntil: 'load' });
    assert(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'mobile horizontal overflow');
    await mobile.locator('#nav-toggle').click();
    assert(await mobile.locator('#nav.open').count() === 1, 'mobile nav should open');
    await mobile.locator('#nav a[href="#work"]').click();
    assert(await mobile.locator('#nav.open').count() === 0, 'mobile nav should close');
    await mobile.close();

    console.log('Smoke test passed');
  } finally {
    await browser.close();
  }
})().catch(err => {
  console.error('Smoke test failed:', err.message);
  process.exit(1);
});
