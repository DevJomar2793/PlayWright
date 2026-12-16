import { test, expect, type Page, type Request, type Response } from '@playwright/test';
import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const base = process.env.CDB_BASE_URL?.trim();
const username = process.env.CDB_USERNAME?.trim();
const password = process.env.CDB_PASSWORD;
const invalidEmail = 'nonexistent-cdb-qa@example.invalid';
const invalidPassword = 'CDB-QA-invalid-password-only';
const errorText = 'Incorrect email or password.';

test.use({ viewport: { width: 1440, height: 900 } });

test.beforeEach(() => {
  test.skip(!base, 'Blocked: missing CDB_BASE_URL.');
  let url: URL;
  try { url = new URL(base!); }
  catch { test.skip(true, 'Blocked: CDB_BASE_URL is not a valid URL.'); return; }
  test.skip(url.protocol !== 'https:', 'Blocked: CDB_BASE_URL must use HTTPS.');
});

test.afterEach(async ({ page }, info) => {
  if (info.status !== 'failed' && info.status !== 'timedOut') return;
  if (new URL(page.url()).pathname !== '/login') {
    info.annotations.push({ type: 'evidence', description: 'Failure screenshot withheld outside login to avoid account data exposure.' });
    return;
  }
  const runId = process.env.CDB_LOGIN_RUN_ID;
  if (!runId) return;
  const folder = path.resolve('projects/cdb/screen_shots', runId);
  mkdirSync(folder, { recursive: true });
  const id = createHash('sha256').update(info.testId).digest('hex').slice(0, 12);
  const file = path.join(folder, `${info.project.name}-${id}-${info.retry}.png`);
  try {
    await page.screenshot({ path: file, fullPage: true, mask: [page.locator('input')] });
    info.annotations.push({ type: 'screenshot', description: file });
  } catch {
    info.annotations.push({ type: 'evidence', description: 'Failure screenshot unavailable.' });
  }
});

function target(pathname: string) { return new URL(pathname, base!).href; }
async function expectPath(page: Page, pathname: string) {
  await expect.poll(() => new URL(page.url()).pathname).toBe(pathname);
  await expect.poll(() => new URL(page.url()).origin).toBe(new URL(base!).origin);
}
function email(page: Page) { return page.getByLabel('Email address', { exact: true }); }
function secret(page: Page) { return page.getByLabel('Password', { exact: true }); }
function submit(page: Page) { return page.getByRole('button', { name: 'Log in', exact: true }); }
function loginAlert(page: Page) {
  return page.getByRole('region', { name: 'Log in to your workspace' }).getByRole('alert');
}

async function open(page: Page) {
  const response = await page.goto(target('/login'));
  expect(response?.status()).toBe(200);
  await expectPath(page, '/login');
  await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
}

function requireCredentials() {
  test.skip(!username || !password, [
    'Blocked: missing',
    ...(!username ? ['CDB_USERNAME'] : []),
    ...(!password ? ['CDB_PASSWORD'] : []),
  ].join(' '));
  return { username: username!, password: password! };
}

function loginResponses(page: Page) {
  const posts: Request[] = [];
  const record = (request: Request) => {
    if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/session/login') posts.push(request);
  };
  page.on('request', record);
  return { posts, stop: () => page.off('request', record) };
}

function isLogin(response: Response) {
  return response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/session/login';
}

async function fillAndSubmit(page: Page, user: string, pass: string) {
  await email(page).fill(user);
  await secret(page).fill(pass);
  const tracker = loginResponses(page);
  const responsePromise = page.waitForResponse(isLogin);
  await submit(page).click();
  const response = await responsePromise;
  expect(await response.request().headerValue('content-type')).toContain('application/json');
  const payload = response.request().postDataJSON();
  expect(Object.keys(payload).sort()).toEqual(['email', 'password']);
  expect(typeof payload.email).toBe('string');
  expect(typeof payload.password).toBe('string');
  return { response, tracker };
}

async function assertUnauthenticated(page: Page) {
  await page.goto(target('/dashboard'));
  await expectPath(page, '/login');
  await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
}

async function assertRejected(page: Page, user: string, pass: string) {
  await open(page);
  const { response, tracker } = await fillAndSubmit(page, user, pass);
  expect(response.status()).toBe(401);
  const body = await response.json();
  expect(body.detail === errorText).toBe(true);
  await expect(loginAlert(page)).toHaveText(errorText);
  await expectPath(page, '/login');
  await assertUnauthenticated(page);
  expect(tracker.posts).toHaveLength(1);
  tracker.stop();
}

async function assertNativeBlock(page: Page, user: string, pass: string, field: 'email' | 'password') {
  await open(page);
  await email(page).fill(user);
  await secret(page).fill(pass);
  const tracker = loginResponses(page);
  await submit(page).click();
  const input = field === 'email' ? email(page) : secret(page);
  await expect(input).toBeFocused();
  expect(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
  expect(await input.evaluate((element: HTMLInputElement) => element.validationMessage.length)).toBeGreaterThan(0);
  await expectPath(page, '/login');
  await expect(loginAlert(page)).toHaveCount(0);
  expect(tracker.posts).toHaveLength(0);
  tracker.stop();
  await assertUnauthenticated(page);
}

test('CDB-LOGIN-01 page content and controls', async ({ page }) => {
  await open(page);
  await expect(page).toHaveTitle('Log in · SCA Contact Database');
  await expect(page.getByText('Use your workspace email and password to log in.')).toBeVisible();
  await expect(email(page)).toBeVisible();
  await expect(secret(page)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();
  await expect(submit(page)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'SCA Contact Database home', exact: true })).toBeVisible();
  const image = page.locator('img').first();
  await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
    element.complete && element.naturalWidth > 0 && element.naturalHeight > 0)).toBe(true);
  await expect(page.getByRole('checkbox')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /forgot password/i })).toHaveCount(0);
  await expect(page.locator('select,video,iframe,embed,object')).toHaveCount(0);
});

test('CDB-LOGIN-02 show and hide password', async ({ page }) => {
  await open(page);
  const tracker = loginResponses(page);
  await secret(page).fill('synthetic-only');
  await expect(secret(page)).toHaveAttribute('type', 'password');
  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(secret(page)).toHaveAttribute('type', 'text');
  await page.getByRole('button', { name: 'Hide password' }).click();
  await expect(secret(page)).toHaveAttribute('type', 'password');
  await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();
  expect(tracker.posts).toHaveLength(0);
  tracker.stop();
});

test('CDB-LOGIN-03 configured credentials open dashboard', async ({ page }) => {
  const data = requireCredentials();
  await open(page);
  const { response, tracker } = await fillAndSubmit(page, data.username, data.password);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.active).toBe(true);
  expect(body.profile !== null && typeof body.profile === 'object').toBe(true);
  const profileKeys = Object.keys(body.profile ?? {});
  for (const key of ['id', 'name', 'email', 'role', 'created_at']) expect(profileKeys).toContain(key);
  await expectPath(page, '/dashboard');
  expect(tracker.posts).toHaveLength(1);
  tracker.stop();
});

test('CDB-LOGIN-04 incorrect password is rejected', async ({ page }) => {
  const data = requireCredentials();
  await assertRejected(page, data.username, invalidPassword);
});

test('CDB-LOGIN-05 incorrect email is rejected', async ({ page }) => {
  const data = requireCredentials();
  await assertRejected(page, invalidEmail, data.password);
});

test('CDB-LOGIN-06 both incorrect credentials are rejected', async ({ page }) => {
  await assertRejected(page, invalidEmail, invalidPassword);
});

test('CDB-LOGIN-07 email is required', async ({ page }) => {
  const data = requireCredentials();
  await assertNativeBlock(page, '', data.password, 'email');
});

test('CDB-LOGIN-08 password is required', async ({ page }) => {
  const data = requireCredentials();
  await assertNativeBlock(page, data.username, '', 'password');
});

test('CDB-LOGIN-09 both fields are required', async ({ page }) => {
  await open(page);
  const tracker = loginResponses(page);
  await submit(page).click();
  await expect(email(page)).toBeFocused();
  for (const input of [email(page), secret(page)]) {
    expect(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
    expect(await input.evaluate((element: HTMLInputElement) => element.validationMessage.length)).toBeGreaterThan(0);
  }
  await expect(loginAlert(page)).toHaveCount(0);
  expect(tracker.posts).toHaveLength(0);
  tracker.stop();
  await assertUnauthenticated(page);
});

test('CDB-LOGIN-10 whitespace-only email blocks login', async ({ page, browserName }) => {
  await open(page);
  await email(page).fill('   ');
  await secret(page).fill('   ');
  const tracker = loginResponses(page);
  await submit(page).click();
  await expect(email(page)).toBeFocused();
  expect(await email(page).inputValue()).toBe('');
  const validity = await email(page).evaluate((element: HTMLInputElement) => ({
    valid: element.validity.valid,
    valueMissing: element.validity.valueMissing,
    typeMismatch: element.validity.typeMismatch,
  }));
  expect(validity.valid).toBe(false);
  // Firefox reports typeMismatch for whitespace-only email; the other engines report valueMissing.
  expect(browserName === 'firefox' ? validity.typeMismatch : validity.valueMissing).toBe(true);
  expect(await secret(page).inputValue()).toBe('   ');
  await expect(loginAlert(page)).toHaveCount(0);
  expect(tracker.posts).toHaveLength(0);
  tracker.stop();
  await assertUnauthenticated(page);
});

test('CDB-LOGIN-11 home links preserve signed-out state', async ({ browser }) => {
  for (const name of ['Back to home', 'SCA Contact Database home']) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      const page = await context.newPage();
      const link = page.getByRole('link', { name, exact: true });

      // 1. Open login and check the link's accessible name, visibility, and destination.
      await test.step(`${name}: verify the login-page link`, async () => {
        await open(page);
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute('href', '/');
      });

      // 2. Follow the link and check the public homepage and signed-out entry point.
      await test.step(`${name}: navigate to the public homepage`, async () => {
        await link.click();
        await expect(page.getByRole('heading', { name: 'Good connections. Great follow-ups.' })).toBeVisible();
        await expectPath(page, '/');
        await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
      });

      // 3. Confirm the protected dashboard still redirects to login.
      await test.step(`${name}: preserve the signed-out session`, async () => {
        await assertUnauthenticated(page);
      });
    } finally {
      await context.close();
    }
  }
});

test('CDB-LOGIN-12 desktop layout and diagnostics', async ({ page }) => {
  let pageErrors = 0;
  const failedRequests: string[] = [];
  page.on('pageerror', () => { pageErrors += 1; });
  page.on('requestfailed', request => {
    const reason = request.failure()?.errorText ?? 'unknown';
    if (!/abort|cancel/i.test(reason)) failedRequests.push(new URL(request.url()).pathname);
  });
  await open(page);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const form = page.locator('form');
  await expect.poll(() => form.evaluate(element => {
    const box = element.getBoundingClientRect();
    return box.left >= 0 && box.right <= innerWidth;
  })).toBe(true);
  await expect.poll(() => page.locator('img').evaluateAll((images: HTMLImageElement[]) =>
    images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  expect(pageErrors).toBe(0);
  expect(failedRequests).toEqual([]);
});

test.describe('CDB-LOGIN-13 no-JavaScript credential exposure', () => {
  test.use({ javaScriptEnabled: false });
  test('synthetic credentials must not appear in URL query', async ({ page }) => {
    await open(page);
    const nonce = randomUUID().slice(0, 12);
    const outgoing = { email: false, password: false };
    page.on('request', request => {
      if (!request.isNavigationRequest()) return;
      const url = new URL(request.url());
      if (url.pathname !== '/login') return;
      outgoing.email ||= url.searchParams.has('email');
      outgoing.password ||= url.searchParams.has('password');
    });
    await email(page).fill(`qa-${nonce}@example.invalid`);
    await secret(page).fill(`synthetic-${nonce}`);
    await submit(page).click();
    const url = new URL(page.url());
    // Clear synthetic field values before Playwright captures failure evidence.
    await email(page).fill('');
    await secret(page).fill('');
    // Inspect only key presence. Never report or attach query values.
    expect.soft(outgoing.email, 'Outgoing login request must not contain an email query key').toBe(false);
    expect.soft(outgoing.password, 'Outgoing login request must not contain a password query key').toBe(false);
    expect.soft(url.searchParams.has('email'), 'Final login URL must not contain an email query key').toBe(false);
    expect.soft(url.searchParams.has('password'), 'Final login URL must not contain a password query key').toBe(false);
  });
});
