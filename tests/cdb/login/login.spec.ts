import { test, expect, type Page } from '@playwright/test';
import { createHash, randomBytes } from 'node:crypto';

const loginPath = '/api/session/login';
const email = (page: Page) => page.getByRole('textbox', { name: 'Email address', exact: true });
const password = (page: Page) => page.getByRole('textbox', { name: 'Password', exact: true });
const submit = (page: Page) => page.getByRole('button', { name: 'Log in', exact: true });

test.beforeEach(async ({ page }) => {
  if (!process.env.CDB_BASE_URL) throw new Error('Blocked: missing CDB_BASE_URL');
  if (new URL(process.env.CDB_BASE_URL).origin !== 'https://cdb.dev.ckt.ph') throw new Error('Blocked: unapproved CDB_BASE_URL');
  await page.goto('/login');
});

// Browser-native validation tests must never leak through to actual authentication.
async function forbidLogin(page: Page) {
  const attempts: string[] = [];
  await page.route('**/api/session/login', async route => {
    attempts.push(route.request().method());
    await route.abort();
  });
  return attempts;
}

test('CDB-LOGIN-01 initial UI and required fields', async ({ page }) => {
  await test.step('Inspect the observed form contract', async () => {
    await expect(page).toHaveTitle('Log in · SCA Contact Database');
    await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
    await expect(email(page)).toHaveAttribute('type', 'email');
    await expect(email(page)).toHaveAttribute('maxlength', '254');
    await expect(email(page)).toHaveAttribute('required', '');
    await expect(password(page)).toHaveAttribute('required', '');
    await expect(password(page)).toHaveAttribute('type', 'password');
    await expect(submit(page)).toBeEnabled();
  });
});

test('CDB-LOGIN-02 empty submission', async ({ page }) => {
  const attempts = await forbidLogin(page);
  await submit(page).click();
  await expect(email(page)).toBeFocused();
  expect(await email(page).evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true);
  expect(attempts).toEqual([]);
});

test('CDB-LOGIN-03 missing password', async ({ page }, info) => {
  const attempts = await forbidLogin(page);
  const seed = createHash('sha256').update(`${process.env.CDB_LOGIN_RUN_ID}:${info.testId}`).digest('hex').slice(0, 12);
  await email(page).fill(`qa-${seed}@example.com`);
  await submit(page).click();
  await expect(password(page)).toBeFocused();
  expect(await password(page).evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true);
  expect(attempts).toEqual([]);
  await info.attach('seed.txt', { body: seed, contentType: 'text/plain' });
});

test('CDB-LOGIN-04 malformed email', async ({ page }, info) => {
  const attempts = await forbidLogin(page);
  const observed: object[] = [];
  for (const value of ['not-an-email', 'qa@', 'qa@.invalid']) {
    await email(page).fill(value);
    await submit(page).click();
    expect(await email(page).evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(true);
    observed.push({ value, message: await email(page).evaluate((input: HTMLInputElement) => input.validationMessage) });
  }
  expect(attempts).toEqual([]);
  await info.attach('native-messages.json', { body: JSON.stringify(observed), contentType: 'application/json' });
});

test('CDB-LOGIN-05 email whitespace', async ({ page }, info) => {
  await forbidLogin(page);
  await email(page).fill('   ');
  await expect(email(page)).toHaveValue('');
  await email(page).fill(' qa@example.com ');
  await info.attach('normalization.json', {
    body: JSON.stringify({ normalized: await email(page).inputValue(), valid: await email(page).evaluate((input: HTMLInputElement) => input.validity.valid) }),
    contentType: 'application/json',
  });
});

test('CDB-LOGIN-06 email length boundaries', async ({ page }, info) => {
  await forbidLogin(page);
  const results: object[] = [];
  for (const length of [253, 254, 255]) {
    // Keep local part and each domain label within their individual length limits.
    const prefix = 'a'.repeat(60) + '@' + 'b'.repeat(63) + '.' + 'c'.repeat(63) + '.';
    const value = prefix + 'd'.repeat(length - prefix.length - 4) + '.com';
    await email(page).fill('');
    await email(page).pressSequentially(value);
    const entered = (await email(page).inputValue()).length;
    expect(entered).toBe(Math.min(length, 254));
    results.push({ requestedLength: length, entered });
  }
  await info.attach('boundaries.json', { body: JSON.stringify(results), contentType: 'application/json' });
});

test('CDB-LOGIN-07 password visibility', async ({ page }) => {
  await forbidLogin(page);
  // Set secret through DOM evaluation so Playwright fill call logs contain no secret.
  const secret = randomBytes(24).toString('base64url');
  await password(page).evaluate((input: HTMLInputElement, value) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, secret);
  await page.getByRole('button', { name: 'Show password', exact: true }).click();
  expect(await password(page).evaluate((input: HTMLInputElement) => input.type === 'text' && input.value.length > 0)).toBe(true);
  await page.getByRole('button', { name: 'Hide password', exact: true }).click();
  expect(await password(page).evaluate((input: HTMLInputElement) => input.type === 'password' && input.value.length > 0)).toBe(true);
  await password(page).evaluate((input: HTMLInputElement) => { input.value = ''; });
});

test('CDB-LOGIN-08 keyboard and accessible feedback', async ({ page }, info) => {
  const key = String(info.project.metadata.tabToAllControls || 'Tab');
  await email(page).focus();
  await page.keyboard.press(key);
  await expect(password(page)).toBeFocused();
  await page.keyboard.press(key);
  await expect(page.getByRole('button', { name: 'Show password' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Hide password' })).toBeFocused();
});

test('CDB-LOGIN-09 successful login and API mapping @auth', async ({ page }, info) => {
  test.skip(info.project.name !== process.env.CDB_LOGIN_AUTH_PROJECT,
    'Blocked: select one approved credentialed browser using CDB_LOGIN_AUTH_PROJECT.');
  if (info.retry || info.repeatEachIndex) throw new Error('Blocked: credentialed attempts cannot be repeated automatically');
  const missing = ['CDB_USERNAME', 'CDB_PASSWORD'].filter(key => !process.env[key]);
  if (missing.length) throw new Error('Blocked: missing ' + missing.join(', '));
  for (const [field, value] of [[email(page), process.env.CDB_USERNAME!], [password(page), process.env.CDB_PASSWORD!]] as const) {
    await field.evaluate((input: HTMLInputElement, secret) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, secret);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }, value);
  }
  const pending = page.waitForResponse(response => new URL(response.url()).origin === 'https://cdb.dev.ckt.ph'
    && new URL(response.url()).pathname === loginPath && response.request().method() === 'POST');
  await submit(page).click();
  const response = await pending;
  const payload = response.request().postDataJSON();
  // Compare privately; failure messages never include request or response values.
  expect(payload.email === process.env.CDB_USERNAME && payload.password === process.env.CDB_PASSWORD).toBe(true);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Object.hasOwn(body, 'active') && Object.hasOwn(body, 'profile')).toBe(true);
  await expect(page).toHaveURL(/\/dashboard$/);
  await info.attach('sanitized-login.json', { body: JSON.stringify({ method: 'POST', path: loginPath, status: response.status(), requestFields: Object.keys(payload), responseFields: Object.keys(body), finalPath: '/dashboard', limitation: 'active value and profile semantics remain unconfirmed; route confirms UI transition only' }), contentType: 'application/json' });
});

test('CDB-LOGIN-10 rejected login', async () => {
  test.skip(true, 'Blocked: rejected-login response contract and failed-attempt scope are unconfirmed.');
});

test('CDB-LOGIN-11 home links', async ({ page }) => {
  for (const name of ['Back to home', 'SCA Contact Database home']) {
    await page.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Good connections.');
    await page.goto('/login');
  }
});

test('CDB-LOGIN-12 responsive images and media @mobile', async ({ page }) => {
  await expect(email(page)).toBeVisible();
  await expect(password(page)).toBeVisible();
  await expect(submit(page)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(async () => {
    expect(await page.locator('img:visible').evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  }).toPass({ timeout: 60_000 });
  await expect(page.locator('video,audio,iframe')).toHaveCount(0);
});

test('CDB-LOGIN-13 session persistence and access boundary', async () => {
  test.skip(true, 'Blocked: session-duration and redirect expectations are unconfirmed.');
});

test('CDB-LOGIN-14 network stability and failure recovery', async ({ page }, info) => {
  const response = await page.reload();
  expect(response?.status()).toBe(200);
  expect(await response!.text()).toContain('Welcome back.');
  await page.route('**/api/session/login', route => route.abort('failed'));
  await info.attach('recovery-scope.txt', { body: 'Document GET verified. Failed-auth UI exercise blocked pending confirmed error behavior; no mock response or backend failure claimed.', contentType: 'text/plain' });
});
