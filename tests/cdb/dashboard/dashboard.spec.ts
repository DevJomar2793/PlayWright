import { test, expect, type Page, type Response } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const base = process.env.CDB_BASE_URL?.trim();
const username = process.env.CDB_USERNAME?.trim();
const password = process.env.CDB_PASSWORD;

test.use({ viewport: { width: 1442, height: 893 } });

test.beforeEach(() => {
  test.skip(!base, 'Blocked: missing CDB_BASE_URL.');
  try {
    test.skip(new URL(base!).protocol !== 'https:', 'Blocked: CDB_BASE_URL must use HTTPS.');
  } catch {
    test.skip(true, 'Blocked: CDB_BASE_URL is not a valid URL.');
  }
});

test.afterEach(async ({ page }, info) => {
  if (info.status !== 'failed' && info.status !== 'timedOut') return;
  if (new URL(page.url()).pathname !== '/dashboard') {
    info.annotations.push({ type: 'evidence', description: 'Dashboard screenshot unavailable outside the dashboard.' });
    return;
  }
  const runId = process.env.CDB_DASHBOARD_RUN_ID;
  if (!runId) return;
  const folder = path.resolve('projects/cdb/screen_shots', runId);
  mkdirSync(folder, { recursive: true });
  const id = createHash('sha256').update(info.testId).digest('hex').slice(0, 12);
  const file = path.join(folder, `${info.project.name}-${id}-${info.retry}.png`);
  try {
    // This chart does not expose contact, sender, or template identities.
    await activity(page).screenshot({ path: file });
    info.annotations.push({ type: 'screenshot', description: file });
  } catch {
    info.annotations.push({ type: 'evidence', description: 'Dashboard screenshot unavailable.' });
  }
});

function endpoint(response: Response, pathname: string) {
  return response.request().method() === 'GET' && new URL(response.url()).pathname === pathname;
}
function activity(page: Page) { return page.getByRole('region', { name: 'Email activity' }); }
function activityPeriod(page: Page) { return page.getByRole('group', { name: 'Activity period' }); }
function recent(page: Page) { return page.getByRole('region', { name: /^Recent sends/ }); }
function search(page: Page) { return page.getByRole('textbox', { name: 'Search recent sends' }); }
function status(page: Page) { return page.getByRole('combobox', { name: 'Filter sends by status' }); }
function dayBars(page: Page) { return activity(page).locator('button[aria-label*=" sent,"][aria-label*=" failed"]'); }
function target(pathname: string) { return new URL(pathname, base!).href; }

function requireCredentials() {
  test.skip(!username || !password, [
    'Blocked: missing', ...(!username ? ['CDB_USERNAME'] : []), ...(!password ? ['CDB_PASSWORD'] : []),
  ].join(' '));
}

type CapturedResponse = { status: number; body?: unknown };

async function signIn(page: Page, bodyPaths: string[] = [], statusPaths: string[] = []) {
  requireCredentials();
  const login = await page.goto(target('/login'));
  expect(login?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  await page.getByLabel('Email address', { exact: true }).fill(username!);
  await page.getByLabel('Password', { exact: true }).fill(password!);
  // Login navigates directly to the dashboard. Capture its first API responses
  // before submitting, and consume needed bodies while that page is still open.
  const dashboardResponses = [...bodyPaths, ...statusPaths].map(pathname =>
    page.waitForResponse(response => endpoint(response, pathname)).then(async response => ({
      pathname,
      status: response.status(),
      body: bodyPaths.includes(pathname) ? await response.json() : undefined,
    })));
  const responsePromise = page.waitForResponse(response =>
    response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/session/login');
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  expect((await responsePromise).status()).toBe(200);
  const captured = await Promise.all(dashboardResponses);
  await expect(page).toHaveURL(target('/dashboard'));
  return new Map<string, CapturedResponse>(captured.map(({ pathname, status, body }) =>
    [pathname, { status, body }]));
}

async function openDashboard(page: Page) {
  await signIn(page);
  const response = await page.request.get(target('/dashboard'));
  expect(response.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
}

async function openEmptyOutbox(page: Page) {
  const responses = await signIn(page, ['/api/mail/outbox']);
  const response = responses.get('/api/mail/outbox');
  expect(response?.status).toBe(200);
  const outbox = response?.body;
  expect(Array.isArray(outbox)).toBe(true);
  test.skip((outbox as unknown[]).length !== 0, 'Blocked: this case requires the explored empty-outbox state.');
  const navigationResponse = await page.request.get(target('/dashboard'));
  expect(navigationResponse.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
}

test('CDB-DASH-01 signed-out dashboard route protection', async ({ page }) => {
  // Arrange: the built-in page fixture starts without an authenticated session.
  // Act.
  await page.goto(target('/dashboard'));
  // Assert.
  await expect(page).toHaveURL(target('/login'));
  await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toHaveCount(0);
});

test('CDB-DASH-02 signed-in dashboard shell and sidebar links', async ({ page }) => {
  await openDashboard(page);
  await expect(page).toHaveTitle('SCA Contact Database');
  await expect(page.getByRole('main')).toBeVisible();
  const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(navigation.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
  const logoLink = page.getByRole('link', { name: 'SCA Contact Database dashboard' });
  await expect(logoLink).toHaveAttribute('href', /^(?:\/dashboard)?$/);
  expect(await logoLink.evaluate((link: HTMLAnchorElement) => link.href)).toBe(target('/dashboard'));
  for (const [name, href] of [
    ['Attendees', '/contacts'], ['Companies', '/companies'], ['Tradeshows', '/tradeshows'],
    ['Users', '/users'], ['Templates', '/templates'], ['Authorization', '/authorization'],
    ['Media Library', '/media-library'],
  ]) await expect(navigation.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
});

test('CDB-DASH-03 sidebar and account menus', async ({ page }) => {
  await openDashboard(page);
  const campaigns = page.getByRole('button', { name: 'Email Campaigns' });
  await campaigns.click();
  await expect(campaigns).toHaveAttribute('aria-expanded', 'true');
  const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  for (const [name, href] of [
    ['Compose email', '/send-mail?view=compose'], ['Campaigns', '/send-mail?view=campaigns'],
    ['Scheduled emails', '/send-mail?view=scheduled'],
  ]) await expect(navigation.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  await campaigns.click();
  await expect(campaigns).toHaveAttribute('aria-expanded', 'false');
  const account = page.getByRole('button', { name: 'Admin account menu' });
  await account.click();
  await expect(account).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('menuitem', { name: 'Profile' })).toHaveAttribute('href', '/profile');
  await expect(page.getByRole('menuitem', { name: 'Logout' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(account).toHaveAttribute('aria-expanded', 'false');
});

test('CDB-DASH-04 summary totals agree with dashboard APIs', async ({ page }, info) => {
  const responses = await signIn(page, ['/api/contacts', '/api/templates', '/api/mail/outbox']);
  const contactsResponse = responses.get('/api/contacts');
  const templatesResponse = responses.get('/api/templates');
  const outboxResponse = responses.get('/api/mail/outbox');
  for (const response of [contactsResponse, templatesResponse, outboxResponse]) expect(response?.status).toBe(200);
  const contacts = contactsResponse?.body as { total?: unknown };
  const templates = templatesResponse?.body as unknown[];
  const outbox = outboxResponse?.body as unknown[];
  expect(typeof contacts.total).toBe('number');
  expect(Array.isArray(templates)).toBe(true);
  expect(Array.isArray(outbox)).toBe(true);
  const attendees = page.getByRole('link', { name: /Total attendees/ });
  const saved = page.getByRole('link', { name: /Saved templates/ });
  await expect(attendees).toHaveAttribute('href', '/contacts');
  await expect(attendees.locator('strong')).toHaveText(String(contacts.total));
  await expect(saved).toHaveAttribute('href', '/templates');
  await expect(saved.locator('strong')).toHaveText(String(templates.length));
  if (outbox.length === 0) {
    await expect(page.getByRole('button', { name: /Emails sent/ }).locator('strong')).toHaveText('0');
    await expect(page.getByRole('button', { name: /Needs attention/ }).locator('strong')).toHaveText('0');
  } else info.annotations.push({ type: 'coverage', description: 'Populated-outbox totals await CDB-DASH-13 rules.' });
});

test('CDB-DASH-05 activity range and empty chart boundaries', async ({ page }) => {
  await openEmptyOutbox(page);
  const seven = activityPeriod(page).getByRole('button', { name: 'Last 7 days', exact: true });
  const thirty = activityPeriod(page).getByRole('button', { name: 'Last 30 days', exact: true });
  await expect(seven).toHaveAttribute('aria-pressed', 'true');
  await expect(dayBars(page)).toHaveCount(7);
  await expect(activity(page)).toContainText('Daily sending activity over the last 7 days.');
  await thirty.click();
  await expect(thirty).toHaveAttribute('aria-pressed', 'true');
  await expect(seven).toHaveAttribute('aria-pressed', 'false');
  await expect(dayBars(page)).toHaveCount(30);
  await expect(activity(page)).toContainText('Daily sending activity over the last 30 days.');
  await expect(activity(page)).toContainText('No sends in this period');
  await expect(activity(page)).toContainText('0 sent copies');
  await expect(activity(page)).toContainText('0 failed attempts');
  await seven.click();
  await expect(seven).toHaveAttribute('aria-pressed', 'true');
  await expect(dayBars(page)).toHaveCount(7);
  await expect(activity(page)).toContainText('No sends in this period');
});

test('CDB-DASH-06 chart day selection and reset', async ({ page }) => {
  await openEmptyOutbox(page);
  await activityPeriod(page).getByRole('button', { name: 'Last 30 days', exact: true }).click();
  const day = dayBars(page).first();
  const label = await day.getAttribute('aria-label');
  const datePart = label?.match(/^[A-Za-z]{3}, ([A-Za-z]{3} \d+):/);
  expect(Boolean(datePart), 'Daily bar must name its month and day.').toBe(true);
  await day.click();
  await expect(day).toHaveAttribute('aria-pressed', 'true');
  await expect(recent(page)).toContainText(datePart![1]);
  await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  await recent(page).getByRole('button', { name: 'Clear selected day' }).click();
  await expect(day).toHaveAttribute('aria-pressed', 'false');
  await expect(recent(page).getByRole('button', { name: 'Clear selected day' })).toHaveCount(0);
  await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
});

test('CDB-DASH-07 recent-send search and clear filters', async ({ page }) => {
  await openEmptyOutbox(page);
  const mutations: string[] = [];
  page.on('request', request => {
    if (/^(POST|PUT|PATCH|DELETE)$/.test(request.method()) && new URL(request.url()).pathname.startsWith('/api/'))
      mutations.push(request.method());
  });
  await search(page).fill('qa-unmatched-dashboard-query');
  await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  await expect(search(page)).toHaveValue('');
  await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
  expect(mutations).toEqual([]);
});

test('CDB-DASH-08 recent-send status and summary card filters', async ({ page }) => {
  await openEmptyOutbox(page);
  await expect(status(page).locator('option')).toHaveText(['All statuses', 'Sent', 'Needs attention']);
  await status(page).selectOption({ label: 'Sent' });
  await expect(status(page).locator('option:checked')).toHaveText('Sent');
  await expect(page.getByRole('button', { name: /Emails sent/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  await expect(status(page).locator('option:checked')).toHaveText('All statuses');
  await page.getByRole('button', { name: /Needs attention/ }).click();
  await expect(status(page).locator('option:checked')).toHaveText('Needs attention');
  await expect(page.getByRole('button', { name: /Needs attention/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  await expect(status(page).locator('option:checked')).toHaveText('All statuses');
  await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
});

test('CDB-DASH-09 sender status agrees with API', async ({ page }) => {
  const responses = await signIn(page, ['/api/sender']);
  const response = responses.get('/api/sender');
  expect(response?.status).toBe(200);
  const sender = response?.body as { configured?: unknown };
  expect(typeof sender.configured).toBe('boolean');
  test.skip(!sender.configured, 'Blocked: unconfigured sender UI requires exploration.');
  const section = page.getByRole('region', { name: 'Sender account' });
  await expect(section).toContainText('Configured');
  await expect(section).toContainText('Connection verified');
  await expect(section.getByRole('link', { name: 'Manage authorization' }))
    .toHaveAttribute('href', '/authorization');
});

test('CDB-DASH-10 quick actions and recent templates', async ({ page }) => {
  const responses = await signIn(page, ['/api/templates']);
  const response = responses.get('/api/templates');
  expect(response?.status).toBe(200);
  const templates = response?.body as unknown[];
  expect(Array.isArray(templates)).toBe(true);
  test.skip(templates.length === 0, 'Blocked: empty-template presentation requires exploration.');
  const quick = page.getByRole('region', { name: 'Quick actions' });
  for (const [name, href] of [
    ['Write an email', '/send-mail?view=compose'], ['Create a template', '/templates?create=1'],
    ['Browse your images', '/media-library'],
  ]) await expect(quick.getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', href);
  const recentTemplates = page.getByRole('region', { name: 'Recent templates' });
  await expect(recentTemplates.getByRole('link', { name: 'View all templates' })).toHaveAttribute('href', '/templates');
  const editLinks = recentTemplates.locator('a[href^="/templates/"][href$="/edit"]');
  const useLinks = recentTemplates.locator('a[href^="/send-mail?template="]');
  const editCount = await editLinks.count();
  expect(editCount).toBeGreaterThan(0);
  expect(editCount).toBeLessThanOrEqual(templates.length);
  expect(await useLinks.count()).toBe(editCount);
  for (let index = 0; index < editCount; index++) {
    const edit = await editLinks.nth(index).getAttribute('href');
    const use = await useLinks.nth(index).getAttribute('href');
    const id = edit?.match(/^\/templates\/([^/]+)\/edit$/)?.[1];
    expect(Boolean(id)).toBe(true);
    expect(Boolean(use && new URL(use, base!).searchParams.get('template') === id)).toBe(true);
  }
});

test('CDB-DASH-11 desktop layout logo and media inventory', async ({ page }) => {
  await openDashboard(page);
  for (const viewport of [{ width: 1442, height: 893 }, { width: 1280, height: 800 }]) {
    await page.setViewportSize(viewport);
    await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
    await expect.poll(() => page.evaluate(() => {
      const headings = ['Email activity', 'Recent sends', 'Sender account', 'Quick actions', 'Recent templates'];
      return {
        noHorizontalOverflow: document.documentElement.scrollWidth <= innerWidth,
        sectionsInView: headings.every(name => {
          const heading = [...document.querySelectorAll('h2')].find(element => element.textContent?.startsWith(name));
          const box = heading?.closest('section')?.getBoundingClientRect();
          return Boolean(box && box.width > 0 && box.left >= 0 && box.right <= innerWidth);
        }),
      };
    })).toEqual({ noHorizontalOverflow: true, sectionsInView: true });
    const logo = page.getByRole('link', { name: 'SCA Contact Database dashboard' }).locator('img:visible');
    await expect(logo).toHaveCount(1);
    expect(await logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0 && image.naturalHeight > 0)).toBe(true);
    expect(await logo.evaluate((image: HTMLImageElement) => {
      const box = image.getBoundingClientRect();
      return Math.abs(box.width / box.height - image.naturalWidth / image.naturalHeight) < 0.02;
    })).toBe(true);
  }
  await expect(page.locator('video,audio,iframe,embed,object')).toHaveCount(0);
});

test('CDB-DASH-12 dashboard requests and browser diagnostics', async ({ page }) => {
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
  const paths = ['/api/session', '/api/contacts', '/api/templates', '/api/mail/outbox', '/api/sender'];
  const responses = await signIn(page, [], paths);
  for (const pathname of paths) expect(responses.get(pathname)?.status).toBe(200);
  await activityPeriod(page).getByRole('button', { name: 'Last 30 days', exact: true }).click();
  await search(page).fill('qa-unmatched-dashboard-query');
  await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
});
