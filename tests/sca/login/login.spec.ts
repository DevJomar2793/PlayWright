import { test as base, expect, type Page, type Request, type Response } from '@playwright/test';
import path from 'node:path';

const home = 'https://www-test.scrapcatapp.com/';
const invalidUsername = 'qa.invalid@example.invalid';
const invalidPassword = 'invalid-qa-password';
const signInPath = '/api/web/signin';
const incorrectUser = 'Incorrect User';
const unknownMessage = 'This user does not exist.';
const combinedFeedback = 'Username & Password Required!';

const destinations = [
  { id: '09', name: 'Forgot Username/Password?', path: '/forgot_password', field: 'Enter your Email Address Here!' },
  { id: '10', name: 'Sign up here!', path: '/signup', field: 'First Name' },
  { id: '11', name: 'Contact Us', path: '/contact-us', field: 'First Name' },
] as const;

const test = base.extend({
  page: async ({ page }, use, info) => {
    await use(page);
    if (info.status === 'failed' || info.status === 'timedOut') {
      const file = path.resolve('projects/sca/screen_shots', process.env.SCA_LOGIN_RUN_ID!,
        info.project.name + '-' + info.testId + '-' + info.retry + '.png');
      try {
        await page.screenshot({ path: file, mask: [username(page), password(page)] });
        info.annotations.push({ type: 'screenshot', description: file });
      } catch {
        info.annotations.push({ type: 'evidence', description: 'Screenshot unavailable after failure.' });
      }
    }
  },
});

const username = (page: Page) => page.getByRole('textbox', { name: 'Username', exact: true });
const password = (page: Page) => page.getByPlaceholder('Password', { exact: true });
const submit = (page: Page) => page.getByRole('button', { name: /Log in/ });
const inline = (page: Page) => page.locator('#logRes');
const dialog = (page: Page) => page.getByRole('dialog', { name: incorrectUser, exact: true });
const link = (page: Page, name: string) => page.getByRole('link', { name, exact: true }).filter({ visible: true });

function isSignIn(request: Request) {
  return request.method() === 'POST' && new URL(request.url()).pathname === signInPath;
}

test.beforeEach(async ({ page, baseURL }) => {
  let authorized = false;
  try { authorized = new URL(baseURL ?? '').href === home; } catch { /* Keep environment values private. */ }
  test.skip(!authorized, 'Blocked: SCA_BASE_URL is missing or does not identify the authorized staging homepage.');
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(home);
  // The verified SCA jQuery binding becomes available after the form appears.
  await page.waitForFunction(() => {
    const app = window as unknown as {
      jQuery?: { _data: (el: Element, key: string) => { click?: unknown[] } | undefined };
    };
    const button = document.querySelector('#SignInButton');
    return document.readyState === 'complete' && button
      && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
  });
});
test.use({ viewport: { width: 1440, height: 900 } });

test('SCA-LOGIN-01 fields are editable and password is masked', async ({ page }) => {
  await expect(username(page)).toBeEditable();
  await expect(password(page)).toBeEditable();
  await password(page).fill(invalidPassword);
  await expect(password(page)).toHaveAttribute('type', 'password');
  await expect(submit(page)).toBeVisible();
  await expect(submit(page)).toBeEnabled();
});

for (const item of [
  { id: '02', name: 'both fields empty', user: '', pass: '', message: combinedFeedback, enter: false },
  { id: '03', name: 'password empty', user: invalidUsername, pass: '', message: 'Password Required!', enter: false },
  { id: '04', name: 'username empty', user: '', pass: invalidPassword, message: 'Username Required!', enter: false },
  { id: '16', name: 'Enter with both fields empty', user: '', pass: '', message: combinedFeedback, enter: true },
]) {
  test('SCA-LOGIN-' + item.id + ' required feedback for ' + item.name, async ({ page }) => {
    await username(page).fill(item.user);
    await password(page).fill(item.pass);
    await expect(username(page)).toHaveValue(item.user);
    await expect(password(page)).toHaveValue(item.pass);
    const requests: Request[] = [];
    const record = (request: Request) => { if (isSignIn(request)) requests.push(request); };
    page.on('request', record);
    try {
      if (item.enter) await password(page).press('Enter');
      else await submit(page).click();
      await expect(inline(page)).toBeVisible();
      await expect(inline(page)).toHaveText(item.message);
      await expect.poll(async () => {
        const [field, message] = await Promise.all([password(page).boundingBox(), inline(page).boundingBox()]);
        return Boolean(field && message && message.y >= field.y + field.height);
      }, { message: 'Required-field feedback appears below Password' }).toBe(true);
      await expect(page.getByRole('dialog')).toBeHidden();
      await expect(page).toHaveURL(home);
      await expect(submit(page)).toBeVisible();
      expect(requests).toHaveLength(0);
    } finally {
      page.off('request', record);
    }
  });
}

async function submitUnknownUser(page: Page, value: string) {
  await username(page).fill(value);
  await password(page).fill(invalidPassword);
  const [response] = await Promise.all([
    page.waitForResponse(r => isSignIn(r.request())),
    submit(page).click(),
  ]);
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({
    LoginStatus: 404,
    Result: 'Incorrect User – This user does not exist.',
  });
  const popup = dialog(page);
  await expect(popup).toBeVisible();
  await expect(popup).toContainText(unknownMessage);
  await expect(popup.getByRole('button', { name: 'OK', exact: true })).toBeVisible();
  await expect(page).toHaveURL(home);
}

test('SCA-LOGIN-05 rejects an unknown username', async ({ page }) => {
  await submitUnknownUser(page, invalidUsername);
});
test('SCA-LOGIN-06 incorrect-user popup offers signup and dismisses', async ({ page }) => {
  await submitUnknownUser(page, invalidUsername);
  const popup = dialog(page);
  await expect(popup.getByRole('link', { name: 'Sign up here', exact: true })).toHaveAttribute('href', '/signup');
  await popup.getByRole('button', { name: 'OK', exact: true }).click();
  await expect(popup).toBeHidden();
  await expect(page).toHaveURL(home);
  await expect(username(page)).toBeEditable();
  await expect(password(page)).toBeEditable();
  await expect(submit(page)).toBeEnabled();
});
test('SCA-LOGIN-07 rejects an unrecognized username format', async ({ page }) => {
  await submitUnknownUser(page, 'not-an-email');
});
test('SCA-LOGIN-08 whitespace-only fields show actionable feedback', async ({ page }) => {
  await username(page).fill('   ');
  await password(page).fill('   ');
  const requests: Request[] = [];
  const responses: Response[] = [];
  const onRequest = (r: Request) => { if (isSignIn(r)) requests.push(r); };
  const onResponse = (r: Response) => { if (isSignIn(r.request())) responses.push(r); };
  page.on('request', onRequest);
  page.on('response', onResponse);
  try {
    await submit(page).click();
    // Keep the UI expectation even when the server rejects the submission.
    await expect.soft(page.getByText(/(?:username|password).*required/i).filter({ visible: true }).first()).toBeVisible();
    await expect(page).toHaveURL(home);
    await expect(submit(page)).toBeVisible();
    await expect.poll(() => responses.length).toBe(requests.length);
    for (const response of responses) {
      expect(response.status()).toBe(422);
      expect(await response.json()).toMatchObject({
        username: ['The username field is required.'],
        password: ['The password field is required.'],
      });
    }
  } finally {
    page.off('request', onRequest);
    page.off('response', onResponse);
  }
});

for (const item of destinations) {
  test('SCA-LOGIN-' + item.id + ' opens ' + item.path, async ({ page }) => {
    const url = new URL(item.path, home).href;
    const [response] = await Promise.all([
      page.waitForResponse(r => r.url() === url && r.request().isNavigationRequest()
        && r.request().frame() === page.mainFrame()),
      link(page, item.name).click(),
    ]);
    expect(response.status()).toBe(200);
    await expect(page).toHaveURL(url);
    await expect(page.getByPlaceholder(item.field, { exact: true })).toBeVisible();
  });
}

test('SCA-LOGIN-12 password has the correct accessible name', async ({ page }) => {
  await expect(password(page)).toHaveAccessibleName('Password');
});

// SCA-LOGIN-13 through 15 await recognition of the configured staging account.
