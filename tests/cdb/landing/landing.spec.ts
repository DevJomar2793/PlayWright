import { test, expect, type Page, type Request, type Response } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const configuredBase = process.env.CDB_BASE_URL?.trim();

test.beforeEach(({ baseURL }) => {
  test.skip(!baseURL || !configuredBase, 'Blocked: missing CDB_BASE_URL.');
  let url: URL;
  try {
    url = new URL(baseURL!);
  } catch {
    test.skip(true, 'Blocked: CDB_BASE_URL is not a valid URL.');
    return;
  }
  test.skip(url.protocol !== 'https:', 'Blocked: CDB_BASE_URL must use HTTPS.');
});

test.use({ viewport: { width: 1440, height: 900 } });

test.afterEach(async ({ page }, info) => {
  if (info.status !== 'failed' && info.status !== 'timedOut') return;
  const runId = process.env.CDB_LANDING_RUN_ID;
  if (!runId) return;
  const directory = path.resolve('projects/cdb/screen_shots', runId);
  mkdirSync(directory, { recursive: true });
  const id = createHash('sha256').update(info.testId).digest('hex').slice(0, 12);
  const file = path.join(directory, `${info.project.name}-${id}-${info.retry}.png`);
  try {
    await page.screenshot({ path: file, fullPage: true });
    info.annotations.push({ type: 'screenshot', description: file });
  } catch {
    info.annotations.push({ type: 'evidence', description: 'Failure screenshot unavailable.' });
  }
});

function origin() {
  return new URL(configuredBase!);
}

async function open(page: Page) {
  const target = new URL('/', origin());
  const response = await page.goto(target.href);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(target.href);
  await expect(page.getByRole('heading', { name: 'Good connections. Great follow-ups.' })).toBeVisible();
}

function preview(page: Page) {
  return page.getByRole('tablist', { name: 'Explore the example workspace' });
}

test('CDB-LP-01 landing content from hero to footer', async ({ page }) => {
  await open(page);
  await expect(page).toHaveTitle('SCA Contact Database');
  for (const name of [
    'Good connections. Great follow-ups.',
    'Small details. Stronger connections.',
    'Behind every email, there’s a person.',
    'Less busywork. More possibility.',
    'Your next great conversation starts with a little hello.',
  ]) await expect(page.getByRole('heading', { name })).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
  await expect(page.getByText('A glimpse of what’s possible. All preview contacts and messages are illustrative.')).toBeVisible();
});

for (const entry of [
  { name: 'Home', hash: '#page-top', target: '#page-top', section: 'header' },
  { name: 'The workspace', hash: '#workspace', target: '#workspace', section: 'header' },
  { name: 'How it works', hash: '#how-it-works', target: '#how-it-works', section: 'header' },
  { name: 'See how it works', hash: '#how-it-works', target: '#how-it-works', section: 'hero' },
] as const) {
  test(`CDB-LP-02 ${entry.name} section navigation`, async ({ page }) => {
    await open(page);
    const link = entry.section === 'header'
      ? page.getByRole('navigation', { name: 'Site navigation' }).getByRole('link', { name: entry.name, exact: true })
      : page.getByRole('link', { name: entry.name, exact: true });
    await link.click();
    await expect(page).toHaveURL(new URL('/' + entry.hash, origin()).href);
    await expect.poll(() => page.locator(entry.target).evaluate(element => {
      const box = element.getBoundingClientRect();
      return box.top >= -1 && box.top < innerHeight;
    })).toBe(true);
  });
}

for (const entry of [
  { name: 'Log in', occurrence: 0 },
  { name: 'Open your workspace', occurrence: 0 },
  { name: 'Find your flow', occurrence: 0 },
  { name: 'Open your workspace', occurrence: 1 },
] as const) {
  test(`CDB-LP-03 ${entry.name} ${entry.occurrence + 1} opens login`, async ({ page, request }) => {
    await open(page);
    await page.getByRole('link', { name: entry.name, exact: true }).nth(entry.occurrence).click();
    await expect(page).toHaveURL(new URL('/login', origin()).href);
    await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
    const response = await request.get(new URL('/login', origin()).href);
    expect(response.status()).toBe(200);
  });
}

test('CDB-LP-04 illustrative preview tabs show only their selected panel', async ({ page }) => {
  await open(page);
  const tabs = preview(page);
  const cases = [
    { name: /Attendees 3/, id: 'attendees', text: 'Team CKT' },
    { name: 'Templates', id: 'templates', text: 'The first follow-up' },
    { name: 'Campaigns', id: 'campaigns', text: 'Sending activity' },
  ] as const;
  await expect(tabs.getByRole('tab', { name: cases[0].name })).toHaveAttribute('aria-selected', 'true');
  for (const entry of cases) {
    await tabs.getByRole('tab', { name: entry.name }).click();
    await expect(tabs.getByRole('tab', { name: entry.name })).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator(`#preview-panel-${entry.id}`)).toBeVisible();
    await expect(page.locator(`#preview-panel-${entry.id}`)).toContainText(entry.text);
    for (const other of cases.filter(item => item.id !== entry.id)) {
      await expect(tabs.getByRole('tab', { name: other.name })).toHaveAttribute('aria-selected', 'false');
      await expect(page.locator(`#preview-panel-${other.id}`)).toBeHidden();
    }
  }
});

test('CDB-LP-05 ArrowRight selects the next preview tab', async ({ page }) => {
  await open(page);
  const tabs = preview(page);
  const attendees = tabs.getByRole('tab', { name: /Attendees 3/ });
  const templates = tabs.getByRole('tab', { name: 'Templates' });
  await attendees.click();
  await expect(attendees).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(templates).toBeFocused();
  await expect(templates).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#preview-panel-templates')).toBeVisible();
});

test('CDB-LP-06 scrolling advances the illustrative email journey', async ({ page }) => {
  const posts: string[] = [];
  const record = (request: Request) => { if (request.method() === 'POST') posts.push(new URL(request.url()).pathname); };
  page.on('request', record);
  try {
    await open(page);
    const status = page.getByRole('status');
    await expect(status).toContainText('composing a personal follow-up email');
    await expect(preview(page).getByRole('tab', { name: /Attendees 3/ })).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('navigation', { name: 'Site navigation' }).getByRole('link', { name: 'The workspace' }).click();
    await expect(preview(page).getByRole('tab', { name: 'Campaigns' })).toHaveAttribute('aria-selected', 'true');
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(status).toContainText('A personal email in every inbox. New connections continue.');
    expect(posts).toEqual([]);
  } finally {
    page.off('request', record);
  }
});

test('CDB-LP-07 landing images and logos load', async ({ page, request }) => {
  await open(page);
  const images = page.locator('img');
  await expect(images).toHaveCount(5);
  await expect(page.locator('img[src*="black-box-architecture"]')).toHaveCount(2);
  await expect(page.locator('img[src*="sca-logo"]')).toHaveCount(3);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
      element.complete && element.naturalWidth > 0 && element.naturalHeight > 0)).toBe(true);
    const source = await image.evaluate((element: HTMLImageElement) => element.currentSrc);
    const response = await request.get(source);
    expect(response.status()).toBe(200);
  }
  await expect(page.getByRole('link', { name: 'SCA Contact Database home' })).toHaveCount(2);
});

test('CDB-LP-08 landing media and form inventory', async ({ page }) => {
  await open(page);
  await expect(page.locator('video,iframe,embed,object,form,input,textarea,select')).toHaveCount(0);
  await expect(preview(page).getByRole('tab')).toHaveCount(3);
});

for (const { width, height } of [
  { width: 1440, height: 900 },
  { width: 768, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`CDB-LP-09 responsive layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const controls = [
      page.getByRole('navigation', { name: 'Site navigation' }).getByRole('link', { name: 'Log in' }),
      page.getByRole('link', { name: 'See how it works' }),
      page.getByRole('link', { name: 'Open your workspace' }).first(),
      page.getByRole('contentinfo').getByRole('link', { name: 'Back to top' }),
    ];
    for (const control of controls) {
      await expect(control).toBeVisible();
      await expect.poll(() => control.evaluate(element => {
        const box = element.getBoundingClientRect();
        return box.left >= 0 && box.right <= innerWidth;
      })).toBe(true);
    }
    for (const name of ['More than a name in a list.', 'A little more you.', 'Send it with intention.']) {
      const heading = page.getByRole('heading', { name });
      await expect(heading).toBeVisible();
      await expect.poll(() => heading.evaluate(element => {
        const box = element.getBoundingClientRect();
        return box.left >= 0 && box.right <= innerWidth;
      })).toBe(true);
    }
    await expect(preview(page).getByRole('tab')).toHaveCount(3);
    if (width <= 768) {
      await expect(page.getByRole('navigation', { name: 'Site navigation' }).getByRole('link', { name: 'The workspace' })).toBeHidden();
      await expect(page.getByRole('navigation', { name: 'Site navigation' }).getByRole('link', { name: 'How it works' })).toBeHidden();
    }
  });
}

test('CDB-LP-10 keyboard skip link and footer Back to top', async ({ page }, info) => {
  await open(page);
  await page.keyboard.press(String(info.project.metadata.tabToAllControls ?? 'Tab'));
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new URL('/#main', origin()).href);
  await expect(page.locator('main#main')).toBeVisible();
  await page.getByRole('contentinfo').getByRole('link', { name: 'Back to top' }).click();
  await expect(page).toHaveURL(new URL('/#page-top', origin()).href);
});

test('CDB-LP-11 document, asset, and browser diagnostics', async ({ page }, info) => {
  const errors: string[] = [];
  const failures: { path: string; reason: string }[] = [];
  const prefetchCancellations: { path: string; reason: string }[] = [];
  const warnings: string[] = [];
  const badResponses: { path: string; status: number }[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'warning') warnings.push(message.text().replace(/https?:\/\/[^\s]+/g, '[resource]'));
  });
  page.on('requestfailed', request => {
    const pathName = new URL(request.url()).pathname;
    const reason = request.failure()?.errorText ?? 'unknown';
    if (request.url().includes('_rsc=') && /abort|cancel/i.test(reason)) {
      prefetchCancellations.push({ path: pathName, reason });
    } else failures.push({ path: pathName, reason });
  });
  page.on('response', (response: Response) => {
    if (response.status() >= 400 && new URL(response.url()).origin === origin().origin) {
      badResponses.push({ path: new URL(response.url()).pathname, status: response.status() });
    }
  });
  await open(page);
  for (const image of await page.locator('img').all()) await image.scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator('img').evaluateAll((items: HTMLImageElement[]) =>
    items.every(item => item.complete && item.naturalWidth > 0))).toBe(true);
  await info.attach('browser-observations', {
    body: JSON.stringify({ errors, failures, prefetchCancellations, warnings, badResponses }, null, 2),
    contentType: 'application/json',
  });
  expect(errors).toEqual([]);
  expect(failures).toEqual([]);
  expect(badResponses).toEqual([]);
});
