import { test, expect, type Page, type Response } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const configuredBase = process.env.CDB_BASE_URL?.trim();
const username = process.env.CDB_USERNAME?.trim();
const password = process.env.CDB_PASSWORD;

test.use({ viewport: { width: 1442, height: 893 } });

test.beforeEach(({ baseURL }) => {
  test.skip(!baseURL || !configuredBase, 'Blocked: missing CDB_BASE_URL.');
  try {
    test.skip(new URL(baseURL!).protocol !== 'https:', 'Blocked: CDB_BASE_URL must use HTTPS.');
  } catch {
    test.skip(true, 'Blocked: CDB_BASE_URL is not a valid URL.');
  }
});

test.afterEach(async ({ page }, info) => {
  if (info.status !== 'failed' && info.status !== 'timedOut') return;
  const runId = process.env.CDB_DASHBOARD_RUN_ID;
  if (!runId || new URL(page.url()).pathname !== '/dashboard') return;
  const folder = path.resolve('projects/cdb/screen_shots', runId);
  mkdirSync(folder, { recursive: true });
  const id = createHash('sha256').update(info.testId).digest('hex').slice(0, 12);
  const file = path.join(folder, `${info.project.name}-${id}-${info.retry}.png`);
  try {
    await page.screenshot({
      path: file, fullPage: true,
      mask: [page.locator('main section').nth(1), page.locator('main section').nth(2),
        page.locator('main section').nth(4), page.getByRole('menu')],
    });
    info.annotations.push({ type: 'screenshot', description: file });
  } catch {
    info.annotations.push({ type: 'evidence', description: 'Failure screenshot unavailable.' });
  }
});

function api(response: Response, endpoint: string) {
  return response.request().method() === 'GET' && new URL(response.url()).pathname === endpoint;
}

function requireCredentials() {
  test.skip(!username || !password, [
    'Blocked: missing', ...(!username ? ['CDB_USERNAME'] : []), ...(!password ? ['CDB_PASSWORD'] : []),
  ].join(' '));
}

async function signIn(page: Page) {
  requireCredentials();
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  await page.getByLabel('Email address', { exact: true }).fill(username!);
  await page.getByLabel('Password', { exact: true }).fill(password!);
  const responsePromise = page.waitForResponse(response =>
    response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/session/login');
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  expect((await responsePromise).status()).toBe(200);
  await expect(page).toHaveURL(new URL('/dashboard', configuredBase!).href);
}

async function openDashboard(page: Page) {
  await signIn(page);
  const response = await page.goto('/dashboard');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
}

function activity(page: Page) { return page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Email activity' }) }); }
function recent(page: Page) { return page.locator('main section').filter({ has: page.getByRole('heading', { name: /Recent sends/ }) }); }
function status(page: Page) { return page.getByLabel('Filter sends by status'); }
function search(page: Page) { return page.getByRole('textbox', { name: 'Search recent sends' }); }

test('CDB-DASH-01 signed-out dashboard redirects to login', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page).toHaveURL(new URL('/login', configuredBase!).href);
  await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toHaveCount(0);
});

test('CDB-DASH-02 dashboard shell and navigation', async ({ page }) => {
  await openDashboard(page);
  await expect(page).toHaveTitle('SCA Contact Database');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('link', { name: 'SCA Contact Database dashboard' })).toHaveAttribute('href', '/dashboard');
  for (const [name, href] of [
    ['Attendees', '/contacts'], ['Companies', '/companies'], ['Tradeshows', '/tradeshows'],
    ['Users', '/users'], ['Templates', '/templates'], ['Authorization', '/authorization'],
    ['Media Library', '/media-library'],
  ]) await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
});

test('CDB-DASH-03 campaign section and account menu', async ({ page }) => {
  await openDashboard(page);
  const campaigns = page.getByRole('button', { name: 'Email Campaigns' });
  await campaigns.click();
  await expect(campaigns).toHaveAttribute('aria-expanded', 'true');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  for (const [name, href] of [
    ['Compose email', '/send-mail?view=compose'],
    ['Campaigns', '/send-mail?view=campaigns'],
    ['Scheduled emails', '/send-mail?view=scheduled'],
  ]) await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  await campaigns.click();
  await expect(campaigns).toHaveAttribute('aria-expanded', 'false');
  const account = page.getByRole('button', { name: 'Admin account menu' });
  await account.click();
  await expect(account).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('menu').getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/profile');
  await expect(page.getByRole('menu').getByRole('button', { name: 'Logout' })).toBeVisible();
  await account.click();
  await expect(account).toHaveAttribute('aria-expanded', 'false');
});

test('CDB-DASH-04 summary totals agree with APIs', async ({ page }, info) => {
  await signIn(page);
  const contactsPromise = page.waitForResponse(r => api(r, '/api/contacts'));
  const templatesPromise = page.waitForResponse(r => api(r, '/api/templates'));
  const outboxPromise = page.waitForResponse(r => api(r, '/api/mail/outbox'));
  await page.goto('/dashboard');
  const [contactsResponse, templatesResponse, outboxResponse] = await Promise.all([contactsPromise, templatesPromise, outboxPromise]);
  for (const response of [contactsResponse, templatesResponse, outboxResponse]) expect(response.status()).toBe(200);
  const contacts = await contactsResponse.json();
  const templates = await templatesResponse.json();
  const outbox = await outboxResponse.json();
  expect(typeof contacts.total).toBe('number');
  expect(Array.isArray(templates)).toBe(true);
  expect(Array.isArray(outbox)).toBe(true);
  await expect(page.getByRole('link', { name: /Total attendees/ })).toHaveAttribute('href', '/contacts');
  await expect(page.getByRole('link', { name: /Total attendees/ })).toContainText(String(contacts.total));
  await expect(page.getByRole('link', { name: /Saved templates/ })).toHaveAttribute('href', '/templates');
  await expect(page.getByRole('link', { name: /Saved templates/ })).toContainText(String(templates.length));
  if (outbox.length === 0) {
    await expect(page.getByRole('button', { name: /Emails sent/ })).toContainText('0');
    await expect(page.getByRole('button', { name: /Needs attention/ })).toContainText('0');
    await expect(recent(page).getByRole('heading', { name: /Recent sends/ })).toContainText('0');
  } else info.annotations.push({ type: 'coverage', description: 'Populated outbox aggregation awaits CDB-DASH-08 data-rule confirmation.' });
});

test('CDB-DASH-05 activity period controls', async ({ page }) => {
  await openDashboard(page);
  const seven = page.getByRole('button', { name: 'Last 7 days' });
  const thirty = page.getByRole('button', { name: 'Last 30 days' });
  await expect(seven).toHaveAttribute('aria-pressed', 'true');
  await expect(activity(page)).toContainText('Daily sending activity over the last 7 days.');
  await thirty.click();
  await expect(thirty).toHaveAttribute('aria-pressed', 'true');
  await expect(seven).toHaveAttribute('aria-pressed', 'false');
  await expect(activity(page)).toContainText('Daily sending activity over the last 30 days.');
  await seven.click();
  await expect(seven).toHaveAttribute('aria-pressed', 'true');
  await expect(activity(page)).toContainText('Daily sending activity over the last 7 days.');
});

test('CDB-DASH-06 chart day selection and reset', async ({ page }) => {
  await openDashboard(page);
  await page.getByRole('button', { name: 'Last 30 days' }).click();
  const day = activity(page).locator('button[title*="Click to filter"]').first();
  const dayLabel = await day.getAttribute('aria-label');
  expect(dayLabel).toBeTruthy();
  await day.click();
  await expect(day).toHaveAttribute('aria-pressed', 'true');
  await expect(recent(page).getByRole('button', { name: 'Clear day' })).toBeVisible();
  await recent(page).getByRole('button', { name: 'Clear day' }).click();
  await expect(day).toHaveAttribute('aria-pressed', 'false');
  await expect(recent(page).getByRole('button', { name: 'Clear day' })).toHaveCount(0);
});

test('CDB-DASH-07 recent sends search and status reset', async ({ page }) => {
  await openDashboard(page);
  await expect(status(page).locator('option')).toHaveText(['All statuses', 'Sent', 'Needs attention']);
  await search(page).fill('qa-no-match-dashboard-20261217');
  await expect(recent(page)).toContainText('No matching sends');
  await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  await expect(search(page)).toHaveValue('');
  for (const value of ['sent', 'attention']) {
    await status(page).selectOption(value);
    await expect(status(page)).toHaveValue(value);
    await recent(page).getByRole('button', { name: 'Clear filters' }).click();
    await expect(status(page)).toHaveValue('all');
  }
});

test('CDB-DASH-09 sender account status agrees with API', async ({ page }) => {
  await signIn(page);
  const senderPromise = page.waitForResponse(r => api(r, '/api/sender'));
  await page.goto('/dashboard');
  const response = await senderPromise;
  expect(response.status()).toBe(200);
  const sender = await response.json();
  const section = page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Sender account' }) });
  if (sender.configured === true) {
    await expect(section).toContainText('Configured');
    await expect(section).toContainText('Connection verified');
  } else test.info().annotations.push({ type: 'coverage', description: 'Unconfigured sender state awaits dashboard exploration.' });
  await expect(section.getByRole('link', { name: 'Manage authorization' })).toHaveAttribute('href', '/authorization');
});

test('CDB-DASH-10 quick actions and recent template links', async ({ page }) => {
  await signIn(page);
  const templatesPromise = page.waitForResponse(r => api(r, '/api/templates'));
  await page.goto('/dashboard');
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  const response = await templatesPromise;
  expect(response.status()).toBe(200);
  const saved = await response.json();
  expect(Array.isArray(saved)).toBe(true);
  const quick = page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Quick actions' }) });
  for (const [name, href] of [
    ['Write an email', '/send-mail?view=compose'],
    ['Create a template', '/templates?create=1'],
    ['Browse your images', '/media-library'],
  ]) await expect(quick.getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', href);
  const templates = page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Recent templates' }) });
  const editLinks = templates.locator('a[href^="/templates/"][href$="/edit"]');
  const useLinks = templates.locator('a[href^="/send-mail?template="]');
  const editCount = await editLinks.count();
  expect(editCount).toBe(Math.min(saved.length, 3));
  expect(await useLinks.count()).toBe(editCount);
});

test('CDB-DASH-11 desktop layout, images, and media inventory', async ({ page }) => {
  await openDashboard(page);
  for (const viewport of [{ width: 1442, height: 893 }, { width: 1280, height: 800 }]) {
    await page.setViewportSize(viewport);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const visibleLogo = page.locator('a[aria-label="SCA Contact Database dashboard"] img:visible');
    await expect(visibleLogo).toHaveCount(1);
    expect(await visibleLogo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0 && img.naturalHeight > 0)).toBe(true);
    expect(await visibleLogo.evaluate((img: HTMLImageElement) => Math.abs(img.width / img.height - img.naturalWidth / img.naturalHeight) < 0.02)).toBe(true);
    await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  }
  await expect(page.locator('video,audio,iframe,embed,object')).toHaveCount(0);
});

test('CDB-DASH-12 dashboard APIs and browser diagnostics', async ({ page }) => {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on('pageerror', error => pageErrors.push(error.name));
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push('console error'); });
  page.on('requestfailed', request => {
    const failure = request.failure()?.errorText ?? '';
    if (/abort|cancel/i.test(failure)) return;
    if (new URL(request.url()).pathname.startsWith('/api/')) failedRequests.push(new URL(request.url()).pathname);
  });
  await signIn(page);
  const endpoints = ['/api/session', '/api/contacts', '/api/templates', '/api/mail/outbox', '/api/sender'];
  const promises = endpoints.map(endpoint => page.waitForResponse(r => api(r, endpoint)));
  await page.goto('/dashboard');
  const responses = await Promise.all(promises);
  for (const response of responses) expect(response.status()).toBe(200);
  await page.getByRole('button', { name: 'Last 30 days' }).click();
  await search(page).fill('qa-no-match-dashboard-20261217');
  await expect(recent(page)).toContainText('No matching sends');
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
});
