import { test as base, expect, type Dialog, type Page, type Request, type Response, type Route } from '@playwright/test';
import path from 'node:path';

const baseUrl = process.env.SCA_BASE_URL?.trim() ?? '';
const stagingUrl = URL.canParse(baseUrl) ? new URL(baseUrl) : undefined;
const home = stagingUrl ? new URL('/', stagingUrl).href : '';
const invalidUsername = 'qa.invalid@example.invalid';
const invalidPassword = 'invalid-qa-password';
const signInPath = '/api/web/signin';
const signOutPath = '/api/web/signout';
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
        await page.screenshot({
          path: file,
          mask: [page.locator('input, textarea, img, svg, video, iframe, canvas, #User')],
          // Authenticated screens and rejection messages can display private account data.
          style: info.annotations.some(annotation => annotation.type === 'uses-staging-account') ? `
            * { color: transparent !important; -webkit-text-fill-color: transparent !important;
                text-shadow: none !important; background-image: none !important; }
            *::before, *::after { visibility: hidden !important; }
          ` : undefined,
        });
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
  return isAuthPost(request, signInPath);
}

function isAuthPost(request: Request, endpoint: string) {
  return request.method() === 'POST' && isAuthUrl(new URL(request.url()), endpoint);
}

function isAuthUrl(url: URL, endpoint: string) {
  return url.pathname === endpoint
    && (url.origin === stagingUrl?.origin || url.hostname.endsWith('.scrapcatapp.com'));
}

function stagingCredentials(requirePassword = true) {
  const user = process.env.SCA_USERNAME;
  const pass = process.env.SCA_PASSWORD;
  const missing = [];
  if (!user?.trim()) missing.push('SCA_USERNAME');
  if (requirePassword && !pass?.trim()) missing.push('SCA_PASSWORD');
  test.skip(missing.length > 0, 'Blocked: missing ' + missing.join(', '));
  test.info().annotations.push({ type: 'uses-staging-account' });
  return { user: user!, pass: pass ?? '' };
}

async function fillCredential(locator: ReturnType<typeof username>, value: string) {
  await expect(locator).toBeEditable();
  // Keep credential values out of Playwright fill-step arguments and failure logs.
  await locator.evaluate((element, text) => {
    const input = element as HTMLInputElement;
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

async function authResponseJson(response: Pick<Response, 'json'>, operation: string) {
  const body: unknown = await response.json().catch(() => undefined);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new Error(operation + ' response body is unavailable or is not a JSON object.');
  }
  return body as Record<string, unknown>;
}

async function authResult(response: Pick<Response, 'json'>) {
  const { LoginStatus, Result } = await authResponseJson(response, 'Sign-in');
  const status = typeof LoginStatus === 'string' && /^\d+$/.test(LoginStatus) ? Number(LoginStatus) : LoginStatus;
  if (typeof status !== 'number' || !Number.isInteger(status)) {
    throw new Error('Sign-in response JSON is missing a numeric LoginStatus.');
  }
  return {
    status,
    incorrectUser: Result === 'Incorrect User – This user does not exist.',
    incorrectPassword: Result === 'Incorrect Password',
  };
}

async function captureAuthResponse<T>(
  page: Page, endpoint: string, trigger: () => Promise<void>, read: (response: Pick<Response, 'json'>) => Promise<T>,
) {
  const matchUrl = (url: URL) => isAuthUrl(url, endpoint);
  let captured: Promise<T> | undefined;
  const capture = async (route: Route) => {
    if (!isAuthPost(route.request(), endpoint)) {
      await route.continue();
      return;
    }
    // Capture the real response before navigation discards its browser-side body.
    const upstream = await route.fetch({ maxRedirects: 0, maxRetries: 0 });
    try {
      captured = read(upstream);
      await captured.catch(() => undefined);
      await route.fulfill({ response: upstream });
    } finally {
      await upstream.dispose();
    }
  };
  await page.route(matchUrl, capture);
  try {
    const [response] = await Promise.all([
      page.waitForResponse(r => isAuthPost(r.request(), endpoint)),
      trigger(),
    ]);
    if (!captured) throw new Error('No upstream authentication response was captured for ' + endpoint);
    return { httpStatus: response.status(), body: await captured };
  } finally {
    await page.unroute(matchUrl, capture);
  }
}

test.beforeEach(async ({ page }) => {
  test.skip(!stagingUrl || !/^https?:$/.test(stagingUrl.protocol) || Boolean(stagingUrl.username || stagingUrl.password),
    'Blocked: SCA_BASE_URL must identify the authorized staging site with a valid HTTP(S) URL.');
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
  await expect(username(page)).toHaveAttribute('placeholder', 'Username');
  await expect(password(page)).toHaveAttribute('placeholder', 'Password');
  await username(page).pressSequentially(invalidUsername);
  await password(page).pressSequentially(invalidPassword);
  await expect(username(page)).toHaveValue(invalidUsername);
  await expect(password(page)).toHaveValue(invalidPassword);
  await expect(password(page)).toHaveAttribute('type', 'password');
  await expect(submit(page)).toBeVisible();
  await expect(submit(page)).toBeEnabled();
});

for (const item of [
  { id: '02', name: 'both fields empty', user: '', pass: '', message: combinedFeedback, enter: false },
  { id: '03', name: 'password empty with a synthetic username', user: invalidUsername, pass: '', message: 'Password Required!', enter: false },
  { id: '03', name: 'password empty with the configured username', user: undefined, pass: '', message: 'Password Required!', enter: false },
  { id: '04', name: 'username empty', user: '', pass: invalidPassword, message: 'Username Required!', enter: false },
  { id: '16', name: 'Enter with both fields empty', user: '', pass: '', message: combinedFeedback, enter: true },
]) {
  test('SCA-LOGIN-' + item.id + ' required feedback for ' + item.name, async ({ page }) => {
    if (item.user === undefined) {
      await fillCredential(username(page), stagingCredentials(false).user);
    } else {
      await username(page).fill(item.user);
      await expect(username(page)).toHaveValue(item.user);
    }
    await password(page).fill(item.pass);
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
  const result = await authResult(response);
  expect(result.status).toBe(404);
  expect(result.incorrectUser, 'Exact unknown-user API message').toBe(true);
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
  const whitespace = '   ';
  await username(page).fill(whitespace);
  await password(page).fill(whitespace);
  await expect(username(page)).toHaveValue(whitespace);
  await expect(password(page)).toHaveValue(whitespace);

  const requests: Request[] = [];
  const responses: Response[] = [];
  let nativeDialogs = 0;
  const onRequest = (r: Request) => { if (isSignIn(r)) requests.push(r); };
  const onResponse = (r: Response) => { if (isSignIn(r.request())) responses.push(r); };
  const onDialog = async (dialog: Dialog) => {
    nativeDialogs++;
    await dialog.dismiss();
  };
  page.on('request', onRequest);
  page.on('response', onResponse);
  page.on('dialog', onDialog);
  try {
    await submit(page).click();
    await expect.poll(async () => responses.length > 0
      || (await inline(page).isVisible() && Boolean((await inline(page).innerText()).trim())),
    { message: 'Submission produces field feedback or a sign-in response' }).toBe(true);
    await expect.poll(() => responses.length - requests.length, {
      message: 'Each sign-in request received a response',
    }).toBe(0);

    for (const response of responses) {
      const payload = response.request().postDataJSON();
      const body = await response.json().catch(() => null);
      const evidence = {
        httpStatus: response.status(),
        usernameSentAsSpaces: payload?.username === whitespace,
        passwordSentAsSpaces: payload?.password === whitespace,
        username: Array.isArray(body?.username) && body.username.includes('The username field is required.'),
        password: Array.isArray(body?.password) && body.password.includes('The password field is required.'),
      };
      await test.info().attach('Whitespace sign-in response checks', {
        body: JSON.stringify(evidence, null, 2),
        contentType: 'application/json',
      });
      expect(evidence, 'Submitted spaces and API field validation').toEqual({
        httpStatus: 422,
        usernameSentAsSpaces: true,
        passwordSentAsSpaces: true,
        username: true,
        password: true,
      });
    }

    const message = inline(page);
    await expect.soft(message, 'Whitespace-only credentials show combined required-field feedback')
      .toHaveText(combinedFeedback);
    await expect.soft(message).toBeVisible();
    await expect.poll(async () => {
      const [field, feedback] = await Promise.all([password(page).boundingBox(), message.boundingBox()]);
      return Boolean(field && feedback && feedback.y >= field.y + field.height);
    }, { message: 'Required-field feedback appears below Password' }).toBe(true);
    await expect(page.getByRole('dialog').or(page.getByRole('alertdialog')).filter({ visible: true })).toHaveCount(0);
    expect(nativeDialogs, 'Unexpected browser dialogs').toBe(0);
    await expect(page).toHaveURL(home);
    await expect(submit(page)).toBeVisible();
  } finally {
    page.off('request', onRequest);
    page.off('response', onResponse);
    page.off('dialog', onDialog);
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

const sellerAccount = (page: Page) => page.getByText('Seller Account', { exact: true }).filter({ visible: true });
const wrongPasswordDialog = (page: Page) => page.getByRole('dialog', { name: 'Incorrect Password', exact: true });

async function submitConfiguredAccount(page: Page, useEnter = false) {
  const { user, pass } = stagingCredentials();
  await fillCredential(username(page), user);
  await fillCredential(password(page), pass);
  let requests = 0;
  const countSignIn = (request: Request) => { if (isSignIn(request)) requests++; };
  page.on('request', countSignIn);
  try {
    const { httpStatus, body } = await captureAuthResponse(page, signInPath,
      () => useEnter ? password(page).press('Enter') : submit(page).click(), authResult);
    expect(httpStatus, 'Sign-in HTTP status').toBe(200);
    expect(body.status, 'Sign-in business status from the upstream JSON').toBe(200);
    await expect(page).toHaveURL(new URL('/account_selection', home).href);
    await expect(page.getByText('My Accounts', { exact: true }).filter({ visible: true })).toBeVisible();
    await expect(sellerAccount(page)).toBeVisible();
    await expect(dialog(page).or(wrongPasswordDialog(page))).toBeHidden();
    expect(requests, 'Sign-in POST count through account selection').toBe(1);
    await test.info().attach('Sign-in response and account selection checks', {
      body: JSON.stringify({ method: 'POST', path: signInPath,
        httpStatus, loginStatus: body.status, signInPosts: requests,
        destination: new URL(page.url()).pathname }, null, 2),
      contentType: 'application/json',
    });
  } finally {
    page.off('request', countSignIn);
  }
}

test('SCA-LOGIN-13 configured credentials sign in by clicking Log in', async ({ page }) => {
  await submitConfiguredAccount(page);
});

test('SCA-LOGIN-14 recognized username with a wrong password shows retry guidance', async ({ page }) => {
  const { user, pass } = stagingCredentials();
  await fillCredential(username(page), user);
  await password(page).fill(pass === invalidPassword ? invalidPassword + '-alternative' : invalidPassword);

  const [response] = await Promise.all([
    page.waitForResponse(r => isSignIn(r.request())),
    submit(page).click(),
  ]);
  expect(response.status()).toBe(200);
  const result = await authResult(response);
  test.skip(result.status === 404, 'Blocked: staging did not recognize SCA_USERNAME.');
  expect(result.status).toBe(402);
  expect(result.incorrectPassword, 'Exact incorrect-password API message').toBe(true);

  const popup = wrongPasswordDialog(page);
  await expect(popup).toBeVisible();
  await expect(popup).toContainText('Please try again.');
  await popup.getByRole('button', { name: 'OK', exact: true }).click();
  await expect(popup).toBeHidden();
  await expect(page).toHaveURL(home);
  await expect(submit(page)).toBeVisible();
});

test('SCA-LOGIN-15 sign-out confirmation ends the session and protects the dashboard', async ({ page }) => {
  await submitConfiguredAccount(page);
  const dashboardUrl = new URL('/dashboard', home).href;
  const dashboard = page.locator('#DashboardSpan');
  await sellerAccount(page).click();
  await expect(page).toHaveURL(dashboardUrl);
  await expect(dashboard).toBeVisible();
  await page.waitForFunction(() => {
    const caret = document.querySelector('#User .ArrowSetting');
    const app = window as typeof window & {
      jQuery?: { _data: (element: Element, key: string) => { click?: unknown[] } | undefined };
    };
    return caret && Boolean(app.jQuery?._data(caret, 'events')?.click?.length);
  }, undefined, { timeout: 60_000 });

  const caret = page.locator('#User .ArrowSetting');
  const signOut = page.locator('#Settings .SignOut_top');
  const confirmation = page.getByRole('dialog').filter({ hasText: 'Are you sure you want to log out?' });
  let requests = 0;
  const countSignOut = (request: Request) => { if (isAuthPost(request, signOutPath)) requests++; };
  page.on('request', countSignOut);
  try {
    await caret.click();
    await expect(signOut).toHaveText('Sign out');
    await signOut.click();
    await expect(confirmation).toBeVisible();
    await confirmation.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(confirmation).toBeHidden();
    await expect(dashboard).toBeVisible();
    await expect(page).toHaveURL(dashboardUrl);
    const cancelledPosts = requests;
    expect(cancelledPosts, 'Sign-out POST count through Cancel').toBe(0);

    if (!(await signOut.isVisible())) await caret.click();
    await signOut.click();
    await expect(confirmation).toBeVisible();
    const { httpStatus, body } = await captureAuthResponse(page, signOutPath,
      () => confirmation.getByRole('button', { name: 'Sign Out', exact: true }).click(),
      response => authResponseJson(response, 'Sign-out'));
    expect(httpStatus, 'Sign-out HTTP status').toBe(200);
    expect(body.status === 200, 'Sign-out JSON status is numeric 200').toBe(true);
    expect(body.message === 'Logged Out', 'Sign-out JSON message is Logged Out').toBe(true);
    await expect(page).toHaveURL(home);
    await expect(submit(page)).toBeVisible();
    expect(requests, 'Sign-out POST count after confirmation').toBe(1);

    const [redirect] = await Promise.all([
      page.waitForResponse(r => r.url() === dashboardUrl && r.request().isNavigationRequest()
        && r.frame() === page.mainFrame()),
      page.goto(dashboardUrl),
    ]);
    expect(redirect.status(), 'Signed-out Dashboard redirect').toBe(302);
    await expect(page).toHaveURL(home);
    await expect(submit(page)).toBeVisible();
    await expect(dashboard).toBeHidden();
    await test.info().attach('Sign-out response and protected dashboard checks', {
      body: JSON.stringify({
        method: 'POST', path: signOutPath, httpStatus, businessStatus: body.status, message: body.message,
        cancelledPosts, confirmedPosts: requests, dashboardRedirectStatus: redirect.status(),
        finalPath: new URL(page.url()).pathname,
      }, null, 2),
      contentType: 'application/json',
    });
  } finally {
    page.off('request', countSignOut);
  }
});

test('SCA-LOGIN-17 configured credentials sign in using Enter', async ({ page }) => {
  await submitConfiguredAccount(page, true);
});
