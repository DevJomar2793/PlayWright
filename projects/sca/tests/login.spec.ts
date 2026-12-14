import { test, expect, type Page, type Request, type Response } from '@playwright/test';

// Approved synthetic invalid data, never supplied account credentials.
const invalidUsername = 'qa.invalid@example.invalid';
const invalidPassword = 'invalid-qa-password';
const signInEndpoint = 'https://scaapi-docker-staging-rpnlb.scrapcatapp.com/api/web/signin';

function isSignInRequest(request: Request): boolean {
  return request.method() === 'POST' && request.url() === signInEndpoint;
}

function isSignInResponse(response: Response): boolean {
  return isSignInRequest(response.request());
}

function controls(page: Page) {
  return {
    username: page.getByRole('textbox', { name: 'Username', exact: true }),
    password: page.getByPlaceholder('Password', { exact: true }),
    submit: page.getByRole('button', { name: /Log in/ }),
    recovery: page.getByRole('link', { name: 'Forgot Username/Password?', exact: true }).filter({ visible: true }),
    signup: page.getByRole('link', { name: 'Sign up here!', exact: true }),
    contact: page.getByRole('link', { name: 'Contact Us', exact: true }).filter({ visible: true }),
  };
}

test.beforeEach(async ({ page, baseURL }) => {
  test.skip(!baseURL, 'Blocked: missing or empty SCA_BASE_URL.');

  // Use only the authorized test environment; do not print rejected values.
  let authorized = false;
  try {
    const url = new URL(baseURL!);
    authorized = url.origin === 'https://www-test.scrapcatapp.com'
      && url.pathname === '/' && !url.search && !url.hash
      && !url.username && !url.password;
  } catch {
    // Malformed environment values are blocked without exposing their contents.
  }
  test.skip(!authorized, 'Blocked: SCA_BASE_URL must identify the authorized SCA test homepage.');

  await page.goto('/');
  await expect(controls(page).submit).toBeVisible();
});

test('SCA-LOGIN-01: login controls are visible and the password is masked', async ({ page }) => {
  // Arrange
  const login = controls(page);

  // Act: inspect the initial login controls.
  // Assert
  for (const control of Object.values(login)) {
    await expect(control).toBeVisible();
    await expect(control).toBeEnabled();
  }
  await expect(login.password).toHaveAttribute('type', 'password');
});

for (const scenario of [
  { id: '02', name: 'both fields empty', username: '', password: '', message: 'Username & Password Required!' },
  { id: '03', name: 'username only', username: invalidUsername, password: '', message: 'Password Required!' },
  { id: '04', name: 'password only', username: '', password: invalidPassword, message: 'Username Required!' },
]) {
  test(`SCA-LOGIN-${scenario.id}: required-field feedback for ${scenario.name}`, async ({ page, baseURL }) => {
    // Arrange
    const login = controls(page);
    const signInRequests: Request[] = [];
    const recordRequest = (request: Request) => {
      if (isSignInRequest(request)) signInRequests.push(request);
    };
    page.on('request', recordRequest);
    try {
      await login.username.fill(scenario.username);
      await login.password.fill(scenario.password);
      await expect(login.username).toHaveValue(scenario.username);
      await expect(login.password).toHaveValue(scenario.password);

      // Act
      await login.submit.click();

      // Assert: requests are observed through completion of inline validation.
      const feedback = page.locator('#logRes');
      await expect(feedback).toBeVisible();
      await expect(feedback).toHaveText(scenario.message);
      await expect.poll(async () => {
        const [passwordBox, feedbackBox] = await Promise.all([
          login.password.boundingBox(), feedback.boundingBox(),
        ]);
        return Boolean(passwordBox && feedbackBox
          && feedbackBox.y >= passwordBox.y + passwordBox.height);
      }, { message: 'Required-field feedback appears below Password' }).toBe(true);
      await expect(page.getByRole('dialog')).toBeHidden();
      await expect(page).toHaveURL(new URL('/', baseURL!).href);
      await expect(login.submit).toBeVisible();
      expect(signInRequests).toHaveLength(0);
    } finally {
      page.off('request', recordRequest);
    }
  });
}

for (const scenario of [
  { id: '05', name: 'unknown username', username: invalidUsername },
  { id: '07', name: 'unrecognized username format', username: 'not-an-email' },
]) {
  test(`SCA-LOGIN-${scenario.id}: ${scenario.name} shows incorrect-user feedback`, async ({ page, baseURL }) => {
    // Arrange
    const login = controls(page);
    await login.username.fill(scenario.username);
    await login.password.fill(invalidPassword);
    const pendingResponse = page.waitForResponse(isSignInResponse);

    // Act
    const [response] = await Promise.all([pendingResponse, login.submit.click()]);

    // Assert
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({
      LoginStatus: 404,
      Result: 'Incorrect User – This user does not exist.',
    });
    const dialog = page.getByRole('dialog', { name: 'Incorrect User' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('This user does not exist.');
    await expect(dialog.getByRole('button', { name: 'OK', exact: true })).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'OK', exact: true })).toHaveText('OK');
    await expect(page).toHaveURL(new URL('/', baseURL!).href);
  });
}

test('SCA-LOGIN-06: incorrect-user popup offers signup and can be dismissed', async ({ page, baseURL }) => {
  // Arrange
  const login = controls(page);
  await login.username.fill(invalidUsername);
  await login.password.fill(invalidPassword);
  const pendingResponse = page.waitForResponse(isSignInResponse);
  const [response] = await Promise.all([pendingResponse, login.submit.click()]);
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({
    LoginStatus: 404,
    Result: 'Incorrect User – This user does not exist.',
  });
  const dialog = page.getByRole('dialog', { name: 'Incorrect User' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { name: 'Incorrect User', exact: true })).toBeVisible();
  await expect(dialog).toContainText('This user does not exist.');
  await expect(dialog.getByRole('link', { name: 'Sign up here', exact: true }))
    .toHaveAttribute('href', /\/?signup$/);

  // Act
  await dialog.getByRole('button', { name: 'OK', exact: true }).click();

  // Assert
  await expect(dialog).toBeHidden();
  await expect(login.username).toBeEditable();
  await expect(login.password).toBeEditable();
  await expect(login.submit).toBeEnabled();
  await expect(page).toHaveURL(new URL('/', baseURL!).href);
});

test('SCA-LOGIN-08: whitespace-only input shows actionable required-field feedback', async ({ page, baseURL }) => {
  // Arrange
  const login = controls(page);
  const requests: Request[] = [];
  const responses: Response[] = [];
  const recordRequest = (request: Request) => {
    if (isSignInRequest(request)) requests.push(request);
  };
  const recordResponse = (response: Response) => {
    if (isSignInResponse(response)) responses.push(response);
  };
  page.on('request', recordRequest);
  page.on('response', recordResponse);
  try {
    await login.username.fill('   ');
    await login.password.fill('   ');

    // Act
    await login.submit.click();

    // Assert: retain the approved UX expectation despite LOGIN-OBS-01.
    await expect.soft(page.getByText(/(?:username|password).*required/i)
      .filter({ visible: true }).first()).toBeVisible();
    await expect(page).toHaveURL(new URL('/', baseURL!).href);
    await expect.poll(() => responses.length).toBe(requests.length);
    for (const response of responses) {
      expect(response.status()).toBe(422);
      expect(await response.json()).toMatchObject({
        username: ['The username field is required.'],
        password: ['The password field is required.'],
      });
    }
  } finally {
    page.off('request', recordRequest);
    page.off('response', recordResponse);
  }
});

for (const scenario of [
  { id: '09', name: 'recovery', control: 'recovery' as const, path: '/forgot_password', field: 'Enter your Email Address Here!' },
  { id: '10', name: 'signup', control: 'signup' as const, path: '/signup', field: 'First Name' },
  { id: '11', name: 'contact', control: 'contact' as const, path: '/contact-us', field: 'First Name' },
]) {
  test(`SCA-LOGIN-${scenario.id}: ${scenario.name} link opens the expected form`, async ({ page, baseURL }) => {
    // Arrange
    const destination = new URL(scenario.path, baseURL!).href;
    const pendingResponse = page.waitForResponse(response =>
      response.request().isNavigationRequest()
      && response.request().frame() === page.mainFrame()
      && response.url() === destination);

    // Act
    const [response] = await Promise.all([
      pendingResponse,
      controls(page)[scenario.control].click(),
    ]);

    // Assert: navigation only; never submit the destination form.
    expect(response.status()).toBe(200);
    await expect(page).toHaveURL(destination);
    await expect(page.getByPlaceholder(scenario.field, { exact: true })).toBeVisible();
  });
}

test('SCA-LOGIN-12: password input has the correct accessible name', async ({ page }) => {
  // Arrange
  const password = controls(page).password;

  // Act: inspect the accessible name.
  // Assert: retain this expectation despite LOGIN-OBS-02.
  await expect(password).toHaveAccessibleName('Password');
});

// Cases 13–15 require a recognized staging account and follow-up exploration.
