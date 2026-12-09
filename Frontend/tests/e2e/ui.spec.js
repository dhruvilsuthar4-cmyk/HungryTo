import { test, expect } from '@playwright/test';

const PAGES = ['Restaurants', 'Menu'];

// Skip the logo intro so tests do not wait on it (it plays once per session).
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('hungryto:intro', '1'));
});

async function open(page, label) {
  await page.getByRole('navigation').getByText(label, { exact: true }).first().click();
}

test('home loads with no console errors or CSP violations', async ({ page }) => {
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  for (const p of PAGES) { await open(page, p); await page.waitForTimeout(300); }
  // Network failures (e.g. Google Fonts on an offline machine) are not app bugs; CSP violations and script errors are.
  expect(errors.filter((e) => !e.startsWith('Failed to load resource'))).toEqual([]);
});

test('every image on the home page loads', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } });
  await page.waitForTimeout(600);
  const broken = await page.$$eval('img', (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
  expect(broken).toEqual([]);
});

test('navigation shows content fast (no blank wipe)', async ({ page }) => {
  await page.goto('/');
  if (page.viewportSize().width < 700) test.skip(true, 'nav links live in the mobile menu');
  await page.waitForTimeout(1500); // let the hero entrance settle so the click is not delayed
  await open(page, 'Menu');
  const t0 = Date.now();
  await expect(page.locator('main h2')).toContainText('dishes', { timeout: 700 });
  expect(Date.now() - t0).toBeLessThan(800);
});

test('no sideways scroll', async ({ page }) => {
  await page.goto('/');
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(over).toBeLessThanOrEqual(0);
});

test('menu dishes do not all show an identical crop', async ({ page }) => {
  await page.goto('/');
  if (page.viewportSize().width < 700) await page.getByRole('button', { name: /menu/i }).first().click();
  await page.evaluate(() => document.querySelector('nav')); // keep nav stable
  await page.goto('/');
  await open(page, 'Menu').catch(() => {});
  const crops = await page.$$eval('main img.photo-crop', (n) => new Set(n.map((i) => i.style.getPropertyValue('--ox') + i.style.getPropertyValue('--oy'))).size);
  expect(crops).toBeGreaterThan(5);
});

test('reduced motion skips the intro', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4173/');
  await expect(page.locator('.intro')).toHaveCount(0);
  await ctx.close();
});
