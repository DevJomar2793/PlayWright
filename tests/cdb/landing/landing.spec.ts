import { test, expect, type Page } from '@playwright/test';
import path from 'node:path';

test.beforeEach(async ({ page }) => {
  const base = process.env.CDB_BASE_URL;
  if (!base) throw new Error('Blocked: missing CDB_BASE_URL');
  if (new URL(base).origin !== 'https://cdb.dev.ckt.ph') throw new Error('Blocked: unapproved CDB_BASE_URL');
  await page.goto('/');
});

test.afterEach(async ({ page }, info) => {
  if (info.status !== 'failed' && info.status !== 'timedOut') return;
  await page.screenshot({ path: path.resolve('projects/cdb/screen_shots', process.env.CDB_LANDING_RUN_ID!, `${info.project.name}-${info.testId}.png`), fullPage: true });
});

async function checkTabs(page: Page) {
  for (const name of ['Templates', 'Campaigns', 'Attendees 3']) {
    await page.getByRole('tab', { name, exact: true }).click();
    await expect(page.getByRole('tab', { name, exact: true })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tab', { selected: true })).toHaveCount(1);
    await expect(page.getByRole('tabpanel')).toHaveCount(1);
    const panel = page.getByRole('tabpanel');
    await expect(panel).toBeVisible();
    await expect(panel).toContainText(name === 'Templates' ? 'The first follow-up' : name === 'Campaigns' ? 'Sending activity' : 'Morgan Lee');
  }
}

test('CDB-LAND-01 structure and content', async ({ page }) => {
  await expect(page).toHaveTitle('SCA Contact Database');
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Good connections.');
  await expect(page.getByRole('navigation', { name: 'Site navigation' })).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
  await expect(page.getByText('A glimpse of what’s possible. All preview contacts and messages are illustrative.')).toBeVisible();
});

test('CDB-LAND-02 desktop section navigation', async ({ page }) => {
  for (const name of ['The workspace', 'How it works', 'See how it works', 'Back to top', 'Home']) {
    const link = page.getByRole('link', { name, exact: true });
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^#/);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.locator(href!)).toBeInViewport();
  }
});

test('CDB-LAND-03 login entry links', async ({ page }) => {
  for (const [name, index] of [['Log in', 0], ['Open your workspace', 0], ['Open your workspace', 1], ['Find your flow', 0]] as const) {
    await page.getByRole('link', { name, exact: true }).nth(index).click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
    await page.goto('/');
  }
});

test('CDB-LAND-04 brand home navigation', async ({ page }) => {
  for (const landmark of ['banner', 'contentinfo'] as const) {
    await page.getByRole(landmark).getByRole('link', { name: 'SCA Contact Database home' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
  await page.goto('/login');
  await page.getByRole('link', { name: 'Back to home', exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
});

test('CDB-LAND-05 preview tab states', async ({ page }) => {
  await checkTabs(page);
});

test('CDB-LAND-06 keyboard accessibility', async ({ page }, info) => {
  const tabKey = String(info.project.metadata.tabToAllControls || 'Tab');
  await page.keyboard.press(tabKey);
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  const tab = page.getByRole('tab', { name: 'Templates', exact: true });
  await tab.focus();
  await expect(tab).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  await info.attach('keyboard-scope.txt', { body: 'Skip link and Enter activation verified. Arrow/Home/End model and focus contrast require confirmation.', contentType: 'text/plain' });
});

test('CDB-LAND-07 responsive layout @mobile', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
  await checkTabs(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('link', { name: 'Open your workspace', exact: true }).last()).toBeVisible();
});

test('CDB-LAND-08 images and logos', async ({ page }, info) => {
  await checkTabs(page);
  // Offscreen lazy images have layout boxes but need viewport exposure to load.
  for (const image of await page.locator('img:visible').all()) await image.scrollIntoViewIfNeeded();
  await expect(async () => {
    const images = await page.locator('img:visible').evaluateAll(elements => elements.map(element => {
      const image = element as HTMLImageElement;
      return { loaded: image.complete && image.naturalWidth > 0, fit: getComputedStyle(image).objectFit };
    }));
    expect(images.length).toBeGreaterThan(0);
    for (const image of images) expect(image.loaded).toBe(true);
  }).toPass({ timeout: 60_000 });
  await expect(page.getByRole('link', { name: 'SCA Contact Database home' })).toHaveCount(2);
  await info.attach('image-accessibility.txt', { body: 'Empty alt attributes were observed during exploration. Decorative intent requires design confirmation; automated visual distortion certification is not claimed.', contentType: 'text/plain' });
});

test('CDB-LAND-09 email journey and motion', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const journey = page.getByRole('region', { name: 'Behind every email, there’s a person.' });
  await journey.scrollIntoViewIfNeeded();
  await expect(journey.getByRole('img')).toHaveAccessibleName(/composes an email/);
  await expect(journey.getByRole('status')).not.toBeEmpty();
  await expect(page.locator('video,audio,iframe')).toHaveCount(0);
  await info.attach('motion-limit.txt', { body: 'Reduced-motion rendering and accessible status checked. Exact animation transitions and motion suppression require confirmed design expectations; no email is sent.', contentType: 'text/plain' });
});

test('CDB-LAND-10 network and console', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.reload();
  expect(response?.status()).toBe(200);
  expect(await response!.text()).toContain('Good connections.');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(errors, 'Uncaught application errors after reload').toEqual([]);
  await info.attach('api-scope.txt', { body: 'Actual document GET and HTML body checked. No landing business API was observed or invented. Asset-by-asset verification and preload warnings require further review.', contentType: 'text/plain' });
});

test('CDB-LAND-11 resource failure and recovery', async ({ page }) => {
  await page.route('**/_next/image?**', route => route.abort('failed'));
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
  await page.unroute('**/_next/image?**');
  await page.reload();
  for (const image of await page.locator('img:visible').all()) await image.scrollIntoViewIfNeeded();
  await expect(async () => {
    expect(await page.locator('img:visible').evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  }).toPass({ timeout: 60_000 });
});
