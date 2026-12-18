import { test, expect, type Locator, type Page, type Request, type Response, type Route, type TestInfo } from '@playwright/test';
import { randomBytes } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const baseURL = process.env.SCA_BASE_URL?.trim() ?? '';
const staging = URL.canParse(baseURL) ? new URL(baseURL) : undefined;
const workerListPath = /^\/api\/list_of_worker\//;
const workerSavePath = '/api/v2/add-worker';
const safeScreenshotStyle = '* { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; background-image: none !important; } *::before, *::after, img, svg, canvas, video, iframe { visibility: hidden !important; }';

type WorkerData = {
  firstName: string;
  lastName: string;
  editedFirstName: string;
  editedLastName: string;
  usernameSuffix: string;
  email: string;
  mobile: string;
  demoPassword: string;
  runId: string;
  runSeed: number;
  caseSeed: number;
};

type SaveData = WorkerData & { password: string };

type SaveCapture = {
  source: 'actual' | 'mocked';
  method: string;
  path: string;
  requestKeys: string[];
  mapping: Record<string, boolean>;
  httpStatus: number;
  body: { Message: unknown; Result: unknown };
};

test.beforeEach(() => {
  const missing = ['SCA_BASE_URL', 'SCA_USERNAME', 'SCA_PASSWORD']
    .filter(name => !process.env[name]?.trim());
  test.skip(missing.length > 0, 'Blocked: missing environment variables: ' + missing.join(', '));
  test.skip(!staging || !/^https?:$/.test(staging.protocol)
    || staging.hostname !== 'www-test.scrapcatapp.com'
    || !!staging.username || !!staging.password,
    'Blocked: SCA_BASE_URL must identify the authorized SCA staging site.');
});

test.afterEach(async ({ page }, info) => {
  if (info.status !== 'failed' && info.status !== 'timedOut') return;
  await clearSavePassword(page).catch(() => {});
  const runId = process.env.SCA_WORKER_RUN_ID;
  if (!runId) return;
  const file = path.resolve('projects/sca/screen_shots', runId,
    info.project.name + '-' + info.testId + '-' + info.retry + '.png');
  try {
    await page.screenshot({
      path: file,
      timeout: 10_000,
      animations: 'disabled',
      style: safeScreenshotStyle,
    });
    info.annotations.push({ type: 'screenshot', description: file });
  } catch {
    info.annotations.push({ type: 'evidence', description: 'Sanitized failure screenshot unavailable.' });
  }
});

function hash32(value: string): number {
  let hash = 0x811c9dc5;
  for (const char of value) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193);
  return hash >>> 0;
}

function generator(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

function generatedData(info: TestInfo, caseId: string): WorkerData {
  const runSeed = Number(process.env.SCA_WORKER_SEED);
  if (!Number.isInteger(runSeed)) throw new Error('SCA_WORKER_SEED is unavailable.');
  const runId = process.env.SCA_WORKER_RUN_ID;
  if (!runId) throw new Error('SCA_WORKER_RUN_ID is unavailable.');
  const caseSeed = hash32([runSeed, runId, info.project.name, caseId].join(':'));
  const random = generator(caseSeed);
  const firstNames = ['Avery', 'Jordan', 'Morgan', 'Taylor', 'Casey', 'Riley'];
  const lastNames = ['Mendoza', 'Santos', 'Navarro', 'Rivera', 'Garcia', 'Reyes'];
  const pick = (values: string[]) => values[Math.floor(random() * values.length)];
  const firstName = pick(firstNames);
  const lastName = pick(lastNames);
  const editedFirstName = firstNames[(firstNames.indexOf(firstName) + 1
    + Math.floor(random() * (firstNames.length - 1))) % firstNames.length];
  const editedLastName = lastNames[(lastNames.indexOf(lastName) + 1
    + Math.floor(random() * (lastNames.length - 1))) % lastNames.length];
  const suffix = 'qa' + caseId.slice(-2) + Math.floor(random() * 0x1_0000_0000)
    .toString(36).padStart(7, '0');
  // 202-555-01xx is a fictional ten-digit range and fits the observed Worker mask.
  const mobile = '20255501' + Math.floor(random() * 100).toString().padStart(2, '0');
  return {
    firstName, lastName, editedFirstName, editedLastName,
    usernameSuffix: suffix,
    email: 'worker-' + suffix + '@example.invalid',
    mobile,
    demoPassword: 'Demo' + Math.floor(random() * 0x1_0000_0000).toString(36),
    runId, runSeed, caseSeed,
  };
}

function generatedSaveData(info: TestInfo, caseId: string): SaveData {
  const data = generatedData(info, caseId);
  return {
    ...data,
    email: 'qa.worker.' + data.runId.slice(-8).toLowerCase() + '.'
      + data.usernameSuffix + '@example.com',
    password: randomBytes(16).toString('hex'),
  };
}

async function attachGenerated(info: TestInfo, data: WorkerData, username?: string) {
  const safeValues = {
    runId: data.runId,
    runSeed: data.runSeed,
    caseSeed: data.caseSeed,
    firstName: data.firstName,
    lastName: data.lastName,
    editedFirstName: data.editedFirstName,
    editedLastName: data.editedLastName,
    username: username ?? '[not entered]',
    email: data.email,
    mobileCandidateNotEntered: data.mobile,
    demoPassword: '[omitted; no real credential was used]',
  };
  await info.attach('generated-worker-data.json', {
    body: Buffer.from(JSON.stringify(safeValues, null, 2)),
    contentType: 'application/json',
  });
}

function apiResponse(page: Page, method: string, endpoint: RegExp): Promise<Response> {
  return page.waitForResponse(response => {
    const url = new URL(response.url());
    return url.hostname.endsWith('scrapcatapp.com')
      && response.request().method() === method && endpoint.test(url.pathname);
  });
}

function recordWorkerWrites(page: Page): string[] {
  const writes: string[] = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.hostname.endsWith('scrapcatapp.com') && url.pathname.startsWith('/api/')
      && !['GET', 'HEAD', 'OPTIONS'].includes(request.method())
      && url.pathname !== '/api/web/signin') {
      writes.push(request.method() + ' ' + url.pathname);
    }
  });
  return writes;
}

async function fillCredential(field: Locator, value: string) {
  await field.evaluate((element, text) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, text);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

async function signInAsSeller(page: Page) {
  await page.goto('/');
  await page.waitForFunction(() => {
    const app = window as typeof window & {
      jQuery?: { _data: (element: Element, key: string) => { click?: unknown[] } | undefined };
    };
    const button = document.querySelector('#SignInButton');
    return document.readyState === 'complete' && button
      && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
  }, undefined, { timeout: 60_000 });
  await fillCredential(page.getByRole('textbox', { name: 'Username', exact: true }),
    process.env.SCA_USERNAME!);
  await fillCredential(page.getByPlaceholder('Password', { exact: true }),
    process.env.SCA_PASSWORD!);
  const [signIn] = await Promise.all([
    apiResponse(page, 'POST', /^\/api\/web\/signin$/),
    page.getByRole('button', { name: /Log in/ }).click(),
  ]);
  expect(signIn.status(), 'Seller sign-in status').toBe(200);
  await expect(page).toHaveURL(/\/account_selection$/);
  await page.getByText('Seller Account', { exact: true }).filter({ visible: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.locator('#DashboardSpan')).toContainText('Seller Dashboard');
}

async function openWorkerList(page: Page, direct = false) {
  await signInAsSeller(page);
  const listResponse = apiResponse(page, 'GET', workerListPath);
  if (direct) await page.goto('/edit_worker');
  else await page.getByRole('link', { name: 'Edit Workers' }).click();
  await expect(page).toHaveURL(/\/edit_worker$/);
  const response = await listResponse;
  expect(response.status(), 'Worker list HTTP status').toBe(200);
  await expect(page.getByText('Current Worker List')).toBeVisible();
  return response;
}

async function openAddWorker(page: Page, direct = false) {
  await openWorkerList(page, direct);
  if (direct) await page.goto('/add_worker');
  else await page.getByRole('button', { name: 'Add Worker' }).click();
  await expect(page).toHaveURL(/\/add_worker$/);
  await expect(page.getByText('Add Worker Info')).toBeVisible();
  await expect(page.getByPlaceholder('Last Name')).toBeVisible();
}

async function existingSyntheticWorker(page: Page) {
  const emailCells = page.locator('li').filter({
    hasText: /^qa\.worker\.[0-9a-f]{8}\.qa08[a-z0-9]+@example\.com$/,
  });
  await expect(emailCells.first(), 'An existing generated QA Worker is required for duplicate checks')
    .toBeVisible();
  for (let index = 0; index < await emailCells.count(); index++) {
    const cells = emailCells.nth(index).locator('xpath=ancestor::ul[1]').locator(':scope > li');
    if (await cells.count() !== 7) continue;
    const username = (await cells.nth(3).innerText()).trim();
    const email = (await cells.nth(4).innerText()).trim();
    if (/^QA-Jomar-.+/.test(username) && username.length <= 40) return { username, email };
  }
  throw new Error('No existing synthetic QA Worker with a valid username suffix was found.');
}

async function fillSaveForm(page: Page, data: SaveData, username?: string, email?: string,
  leaveInitialUsername = false) {
  const userField = page.getByPlaceholder('User Name');
  const fullUsername = username ?? (await userField.inputValue()) + data.usernameSuffix;
  await page.getByPlaceholder('Last Name').fill(data.lastName);
  await page.getByPlaceholder('First Name').fill(data.firstName);
  if (!leaveInitialUsername) await userField.fill(fullUsername);
  await page.getByPlaceholder('E-mail Address').fill(email ?? data.email);
  await page.getByPlaceholder('Mobile Number').fill(data.mobile);
  await fillCredential(page.getByPlaceholder('Password'), data.password);
  return fullUsername;
}

async function clearSavePassword(page: Page) {
  const field = page.getByPlaceholder('Password');
  if (await field.count()) await field.fill('').catch(() => {});
}

async function saveWithCapture(page: Page, data: SaveData, username: string, email: string) {
  let resolveCapture!: (value: SaveCapture) => void;
  let rejectCapture!: (reason: Error) => void;
  const captured = new Promise<SaveCapture>((resolve, reject) => {
    resolveCapture = resolve;
    rejectCapture = reject;
  });
  const handler = async (route: Route) => {
    try {
      const request = route.request();
      const payload = request.postDataJSON() as Record<string, unknown>;
      const response = await route.fetch();
      const rawBody = await response.json() as Record<string, unknown>;
      await route.fulfill({ response });
      resolveCapture({
        source: 'actual',
        method: request.method(),
        path: new URL(request.url()).pathname,
        requestKeys: Object.keys(payload).sort(),
        mapping: {
          sellerIdPresent: Boolean(payload.seller_id),
          lastNameMatches: payload.last_name === data.lastName,
          firstNameMatches: payload.first_name === data.firstName,
          usernameMatches: payload.username === username,
          emailMatches: payload.email === email,
          mobileMatches: String(payload.mobile_number ?? '').replace(/\D/g, '') === data.mobile,
          passwordMatches: payload.password === data.password,
        },
        httpStatus: response.status(),
        body: { Message: rawBody.Message, Result: rawBody.Result },
      });
    } catch (error) {
      rejectCapture(error as Error);
      await route.continue().catch(() => {});
    }
  };
  await page.route('**/api/v2/add-worker', handler);
  let requestSeen = false;
  const onRequest = (request: Request) => {
    if (request.method() === 'POST' && new URL(request.url()).pathname === workerSavePath) {
      requestSeen = true;
    }
  };
  page.on('request', onRequest);
  try {
    await page.getByRole('button', { name: 'Save Worker Info' }).click();
    const dialog = page.getByRole('dialog', { name: 'ERROR!' });
    await Promise.race([
      captured,
      dialog.waitFor({ state: 'visible' }),
    ]);
    if (!requestSeen) {
      const message = await dialog.innerText();
      throw new Error('Worker Save stopped before POST; UI feedback: '
        + message.split('\n').slice(0, 3).join(' | '));
    }
    return await captured;
  } finally {
    page.off('request', onRequest);
    await page.unroute('**/api/v2/add-worker', handler);
  }
}

async function attachSaveResult(info: TestInfo, capture: SaveCapture, outcome: Record<string, unknown>) {
  await info.attach('worker-save-result.json', {
    body: Buffer.from(JSON.stringify({ ...capture, ...outcome }, null, 2)),
    contentType: 'application/json',
  });
}

async function postDuplicateToApi(page: Page, listResponse: Response, data: SaveData,
  username: string, email: string): Promise<SaveCapture> {
  const parts = new URL(listResponse.url()).pathname.split('/').filter(Boolean);
  const sellerId = parts.at(-1);
  if (!sellerId || !/^\d+$/.test(sellerId))
    throw new Error('Worker List response did not expose a numeric seller ID.');
  const observedHeaders = await listResponse.request().allHeaders();
  const authHeaders: Record<string, string> = {};
  for (const name of ['authorization', 'x-api-key', 'x-auth-token', 'origin', 'referer']) {
    if (observedHeaders[name]) authHeaders[name] = observedHeaders[name];
  }
  const payload = {
    seller_id: sellerId,
    last_name: data.lastName,
    first_name: data.firstName,
    username,
    email,
    mobile_number: data.mobile,
    password: data.password,
  };
  const response = await page.context().request.post(
    'https://scaapi-docker-staging-rpnlb.scrapcatapp.com' + workerSavePath,
    { data: payload, headers: authHeaders, failOnStatusCode: false },
  );
  const rawBody = await response.json() as Record<string, unknown>;
  return {
    source: 'actual', method: 'POST', path: workerSavePath,
    requestKeys: Object.keys(payload).sort(),
    mapping: {
      sellerIdPresent: Boolean(sellerId),
      lastNameMatches: true, firstNameMatches: true, usernameMatches: true,
      emailMatches: true, mobileMatches: true, passwordMatches: true,
    },
    httpStatus: response.status(),
    body: { Message: rawBody.Message, Result: rawBody.Result },
  };
}

async function saveWithMockedResponse(page: Page, data: SaveData, username: string,
  body: { Message: number; Result: string }): Promise<SaveCapture> {
  let capture: SaveCapture | undefined;
  const handler = async (route: Route) => {
    const request = route.request();
    const payload = request.postDataJSON() as Record<string, unknown>;
    capture = {
      source: 'mocked', method: request.method(), path: new URL(request.url()).pathname,
      requestKeys: Object.keys(payload).sort(),
      mapping: {
        sellerIdPresent: Boolean(payload.seller_id),
        lastNameMatches: payload.last_name === data.lastName,
        firstNameMatches: payload.first_name === data.firstName,
        usernameMatches: payload.username === username,
        emailMatches: payload.email === data.email,
        mobileMatches: String(payload.mobile_number ?? '').replace(/\D/g, '') === data.mobile,
        passwordMatches: payload.password === data.password,
      },
      httpStatus: 200, body,
    };
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  };
  await page.route('**/api/v2/add-worker', handler);
  try {
    await page.getByRole('button', { name: 'Save Worker Info' }).click();
    await expect(page.getByRole('dialog', { name: 'ERROR!' })).toBeVisible();
    if (!capture) throw new Error('UI did not send the mocked Worker Save request.');
    return capture;
  } finally {
    await page.unroute('**/api/v2/add-worker', handler);
  }
}

async function enterRecordedOrder(page: Page, data: WorkerData) {
  const last = page.getByPlaceholder('Last Name');
  const first = page.getByPlaceholder('First Name');
  const username = page.getByPlaceholder('User Name');
  const email = page.getByPlaceholder('E-mail Address');
  const password = page.getByPlaceholder('Password');
  const mobile = page.getByPlaceholder('Mobile Number');
  const prefix = await username.inputValue();
  const fullUsername = prefix + data.usernameSuffix;

  await last.fill(data.lastName);
  await first.fill(data.firstName);
  await username.fill(fullUsername);
  await email.fill(data.email);
  await email.press('Tab');
  await expect(password).toBeFocused();
  await password.fill(data.demoPassword);
  await mobile.click();
  await last.fill(data.editedLastName);
  await first.fill(data.editedFirstName);
  return { prefix, fullUsername };
}

test('SCA-WORKER-01 current worker list loads for the seller', async ({ page }, info) => {
  // Arrange/Act: register the list response before opening Edit Workers.
  const response = await openWorkerList(page);
  // Assert: navigation and the visible list structure are present.
  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  for (const heading of ['Last Name', 'First Name', 'User Name', 'Email', 'Mobile Number', 'Action']) {
    await expect(page.getByText(heading, { exact: true }).first()).toBeVisible();
  }
  await expect(page.getByRole('button', { name: 'Add Worker' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'View Deactivated Accounts' })).toBeVisible();
  const rows = await page.getByRole('link', { name: 'Edit Account' }).count();
  await info.attach('worker-list-summary.json', {
    body: Buffer.from(JSON.stringify({
      httpStatus: response.status(),
      renderedRows: rows,
    })),
    contentType: 'application/json',
  });
});

test('SCA-WORKER-02 Add Worker starts with six usable fields', async ({ page }) => {
  await openWorkerList(page);
  const writes = recordWorkerWrites(page);
  await page.getByRole('button', { name: 'Add Worker' }).click();
  await expect(page).toHaveURL(/\/add_worker$/);
  await expect(page.getByText('Add Worker Info')).toBeVisible();
  for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
    await expect(page.getByPlaceholder(label)).toBeEmpty();
  }
  const username = page.getByPlaceholder('User Name');
  await expect(username).toBeVisible();
  expect((await username.inputValue()).length, 'Seller username prefix').toBeGreaterThan(0);
  await expect(page.getByRole('button', { name: 'Clear' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save Worker Info' })).toBeVisible();
  expect(writes, 'Opening Add Worker must not save a worker').toEqual([]);
});

test('SCA-WORKER-03 generated data follows recorded entry and edit order', async ({ page }, info) => {
  const data = generatedData(info, 'SCA-WORKER-03');
  await openAddWorker(page);
  const writes = recordWorkerWrites(page);
  const { fullUsername } = await enterRecordedOrder(page, data);
  await attachGenerated(info, data, fullUsername);
  const password = page.getByPlaceholder('Password');
  const passwordRetained = await password.inputValue() === data.demoPassword;
  await password.fill('');
  await expect(page.getByPlaceholder('Last Name')).toHaveValue(data.editedLastName);
  await expect(page.getByPlaceholder('First Name')).toHaveValue(data.editedFirstName);
  await expect(page.getByPlaceholder('User Name')).toHaveValue(fullUsername);
  await expect(page.getByPlaceholder('E-mail Address')).toHaveValue(data.email);
  expect(passwordRetained, 'Demonstration password was retained before clearing').toBe(true);
  await expect(page.getByPlaceholder('Mobile Number')).toBeEmpty();
  expect(writes, 'Field entry must not save a worker').toEqual([]);
});

test('SCA-WORKER-04 Clear resets every transient entry', async ({ page }, info) => {
  const data = generatedData(info, 'SCA-WORKER-04');
  await openAddWorker(page);
  const writes = recordWorkerWrites(page);
  const { prefix, fullUsername } = await enterRecordedOrder(page, data);
  await attachGenerated(info, data, fullUsername);
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(page).toHaveURL(/\/add_worker$/);
  for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
    await expect(page.getByPlaceholder(label)).toBeEmpty();
  }
  await expect(page.getByPlaceholder('User Name')).toHaveValue(prefix);
  expect(writes, 'Clear must not save a worker').toEqual([]);
});

for (const omitted of ['all', 'last name', 'first name', 'username', 'email', 'password', 'mobile']) {
  test('SCA-WORKER-05 rejects missing ' + omitted + ' before a Worker API write', async ({ page }, info) => {
    const data = generatedSaveData(info, 'SCA-WORKER-05-' + omitted);
    await openAddWorker(page);
    const writes = recordWorkerWrites(page);
    if (omitted !== 'all') {
      await fillSaveForm(page, data, undefined, undefined, omitted === 'username');
      if (omitted === 'last name') await page.getByPlaceholder('Last Name').fill('');
      if (omitted === 'first name') await page.getByPlaceholder('First Name').fill('');
      if (omitted === 'email') await page.getByPlaceholder('E-mail Address').fill('');
      if (omitted === 'password') await clearSavePassword(page);
      if (omitted === 'mobile') await page.getByPlaceholder('Mobile Number').fill('');
    }
    const expected = omitted === 'username'
      ? 'Username Invalid!' : 'Please fill in all worker details!';
    const dialog = page.getByRole('dialog', { name: 'ERROR!' });
    let actual = '';
    try {
      await page.getByRole('button', { name: 'Save Worker Info' }).click();
      await expect(dialog).toBeVisible();
      actual = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
    } finally {
      await clearSavePassword(page);
    }
    await expect(dialog).toContainText(expected);
    await expect(page).toHaveURL(/\/add_worker$/);
    expect(writes, 'Incomplete registration must not call a Worker write API').toEqual([]);
    await info.attach('worker-required-field-result.json', {
      body: Buffer.from(JSON.stringify({ omitted, uiFeedback: actual, workerWrites: writes })),
      contentType: 'application/json',
    });
  });
}

for (const conflict of ['username', 'email'] as const) {
  const caseId = conflict === 'username' ? 'SCA-WORKER-06' : 'SCA-WORKER-07';
  const expectedBody = conflict === 'username'
    ? { Message: 404, Result: 'Username already exists' }
    : { Message: 403, Result: 'Email already exists' };

  test(caseId + ' actual API rejects duplicate ' + conflict, async ({ page }, info) => {
    const data = generatedSaveData(info, caseId + '-api');
    const listResponse = await openWorkerList(page);
    const fixture = await existingSyntheticWorker(page);
    const countBefore = await page.getByRole('link', { name: 'Edit Account' }).count();
    await page.getByRole('button', { name: 'Add Worker' }).click();
    await expect(page).toHaveURL(/\/add_worker$/);
    const prefix = await page.getByPlaceholder('User Name').inputValue();
    const username = conflict === 'username' ? fixture.username : prefix + data.usernameSuffix;
    const email = conflict === 'email' ? fixture.email : data.email;
    const capture = await postDuplicateToApi(page, listResponse, data, username, email);
    await page.goto('/edit_worker');
    await expect.poll(() => page.getByRole('link', { name: 'Edit Account' }).count()).toBe(countBefore);
    await attachSaveResult(info, capture, {
      validationLayer: 'backend', duplicateField: conflict,
      listCountBefore: countBefore, listCountAfter: countBefore,
    });
    expect(capture.source).toBe('actual');
    expect(capture.method).toBe('POST');
    expect(capture.path).toBe(workerSavePath);
    expect(capture.requestKeys).toEqual([
      'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
    ]);
    expect(capture.httpStatus).toBe(200);
    expect(capture.body).toEqual(expectedBody);
  });

  test(caseId + ' UI shows mocked duplicate ' + conflict + ' response', async ({ page }, info) => {
    const data = generatedSaveData(info, caseId + '-mock');
    await openAddWorker(page);
    const username = await fillSaveForm(page, data);
    let capture: SaveCapture;
    try {
      capture = await saveWithMockedResponse(page, data, username, expectedBody);
    } finally {
      await clearSavePassword(page);
    }
    const dialog = page.getByRole('dialog', { name: 'ERROR!' });
    await expect(dialog).toContainText(expectedBody.Result + '!');
    const uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
    await attachSaveResult(info, capture, { validationLayer: 'frontend', uiFeedback, mocked: true });
    expect(capture.source).toBe('mocked');
    expect(capture.method).toBe('POST');
    expect(capture.path).toBe(workerSavePath);
    expect(Object.values(capture.mapping).every(Boolean), 'Safe request mapping').toBe(true);
    expect(capture.httpStatus).toBe(200);
    expect(capture.body).toEqual(expectedBody);
    await expect(page).toHaveURL(/\/add_worker$/);
  });
}

test('SCA-WORKER-08 creates one QA Worker and checks the final list state', async ({ page }, info) => {
  const data = generatedSaveData(info, 'SCA-WORKER-08');
  await openAddWorker(page);
  const username = await fillSaveForm(page, data);
  const feedback: string[] = [];
  await page.exposeFunction('__qaWorkerFeedback', (message: string) => feedback.push(message));
  await page.evaluate(() => {
    const report = () => {
      const callback = (window as typeof window & { __qaWorkerFeedback: (value: string) => void })
        .__qaWorkerFeedback;
      for (const element of document.querySelectorAll('.swal2-popup,[role="alert"],[role="status"],.toast')) {
        const message = (element as HTMLElement).innerText?.trim();
        if (message) callback(message.slice(0, 200));
      }
    };
    new MutationObserver(report).observe(document.body, { childList: true, subtree: true, characterData: true });
    report();
  });
  let capture: SaveCapture;
  try {
    capture = await saveWithCapture(page, data, username, data.email);
  } finally {
    await clearSavePassword(page);
  }
  await expect(page).toHaveURL(/\/edit_worker$/);
  const usernameCell = page.getByText(username, { exact: true });
  await expect(usernameCell).toHaveCount(1);
  const row = usernameCell.locator('xpath=ancestor::ul[1]');
  const cells = row.locator(':scope > li');
  await expect(cells.nth(1)).toHaveText(data.lastName);
  await expect(cells.nth(2)).toHaveText(data.firstName);
  await expect(cells.nth(4)).toHaveText(data.email);
  const displayedMobile = await cells.nth(5).getByRole('textbox').inputValue();
  expect(displayedMobile.replace(/\D/g, '')).toBe(data.mobile);
  const editPath = await row.getByRole('link', { name: 'Edit Account' }).getAttribute('href');
  const successFeedback = [...new Set(feedback)].filter(message => /success|created|added/i.test(message));
  await attachSaveResult(info, capture, {
    username, email: data.email, mobile: data.mobile, editPath,
    listMatches: 1, successFeedback,
  });
  const screenshot = path.resolve('projects/sca/screen_shots', data.runId,
    info.project.name + '-' + info.testId + '-created.png');
  await mkdir(path.dirname(screenshot), { recursive: true });
  await page.screenshot({ path: screenshot, style: safeScreenshotStyle, animations: 'disabled' });
  await info.attach('worker-created-sanitized.png', { path: screenshot, contentType: 'image/png' });
  expect(capture.method).toBe('POST');
  expect(capture.path).toBe(workerSavePath);
  expect(capture.requestKeys).toEqual([
    'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  ]);
  expect(Object.values(capture.mapping).every(Boolean), 'Safe field mapping and password equality').toBe(true);
  expect(capture.httpStatus).toBe(200);
  expect(capture.body).toEqual({ Message: 202, Result: 'Success' });
  expect.soft(successFeedback.length, 'Visible success feedback after Worker Save').toBeGreaterThan(0);
});

test('SCA-WORKER-09 email and username input boundaries do not save a worker', async ({ page }, info) => {
  const data = generatedData(info, 'SCA-WORKER-09');
  await openAddWorker(page);
  const writes = recordWorkerWrites(page);
  const email = page.getByPlaceholder('E-mail Address');
  const username = page.getByPlaceholder('User Name');
  const prefix = await username.inputValue();
  const malformedEmail = data.usernameSuffix + '.invalid';

  // Email format is checked on Save, so field entry must not create a worker.
  await email.fill(malformedEmail);
  await email.press('Tab');
  await expect(email).toHaveValue(malformedEmail);
  await expect(email).toHaveAttribute('type', 'text');

  // The seller prefix is retained when the editable suffix is cleared.
  await username.fill('');
  await expect(username).toHaveValue(prefix);
  await username.fill(prefix + data.usernameSuffix);
  await username.press('End');
  await page.keyboard.type(' ');
  await expect(username).toHaveValue(prefix + data.usernameSuffix);

  // Pasted text takes a different path from physical keypress filtering.
  const pastedUsername = prefix + data.usernameSuffix + ' ' + data.caseSeed.toString(36);
  await username.fill(pastedUsername);
  await expect(username).toHaveValue(pastedUsername);
  const longUsername = prefix + data.usernameSuffix.padEnd(255 - prefix.length, 'a');
  await username.fill(longUsername);
  await expect(username).toHaveValue(longUsername);
  await info.attach('worker-input-boundaries.json', {
    body: Buffer.from(JSON.stringify({
      runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
      malformedEmail, prefixLength: prefix.length, longUsernameLength: longUsername.length,
      typedSpaceRejected: true, pastedSpaceRetained: true,
    }, null, 2)),
    contentType: 'application/json',
  });
  expect(writes, 'Field entry must not save a worker').toEqual([]);
});

for (const invalid of ['email without at sign', 'whitespace email', 'username prefix only']) {
  test('SCA-WORKER-09 rejects ' + invalid + ' on Save', async ({ page }, info) => {
    const data = generatedSaveData(info, 'SCA-WORKER-09-' + invalid);
    await openAddWorker(page);
    const writes = recordWorkerWrites(page);
    await fillSaveForm(page, data, undefined, undefined, invalid === 'username prefix only');
    if (invalid === 'email without at sign') {
      await page.getByPlaceholder('E-mail Address').fill(data.usernameSuffix + '.invalid');
    } else if (invalid === 'whitespace email') {
      await page.getByPlaceholder('E-mail Address').fill('   ');
    }
    const expected = invalid === 'email without at sign' ? 'Email Invalid!'
      : invalid === 'whitespace email' ? 'Email Invalid!' : 'Username Invalid!';
    const dialog = page.getByRole('dialog', { name: 'ERROR!' });
    let uiFeedback = '';
    try {
      await page.getByRole('button', { name: 'Save Worker Info' }).click();
      await expect(dialog).toBeVisible();
      uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
    } finally {
      await clearSavePassword(page);
    }
    await expect(dialog).toContainText(expected);
    await expect(page).toHaveURL(/\/add_worker$/);
    expect(writes, 'Invalid input must not call a Worker write API').toEqual([]);
    await info.attach('worker-invalid-input-result.json', {
      body: Buffer.from(JSON.stringify({ invalid, uiFeedback, workerWrites: writes })),
      contentType: 'application/json',
    });
  });
}

test('SCA-WORKER-10 Mobile Number filters typed non-digits', async ({ page }, info) => {
  const data = generatedData(info, 'SCA-WORKER-10');
  await openAddWorker(page);
  const mobile = page.getByPlaceholder('Mobile Number');
  const digits = data.mobile.slice(0, 6);
  const invalidCharacter = ['a', '!', '#'][data.caseSeed % 3];
  const mixedText = data.mobile.slice(0, 2) + invalidCharacter + data.mobile.slice(2, 4);
  await mobile.focus();
  await page.keyboard.type(digits);
  await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  await page.keyboard.type(invalidCharacter);
  await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  await mobile.fill('');
  await mobile.focus();
  await page.keyboard.insertText(mixedText);
  const inserted = await mobile.inputValue();
  await info.attach('mobile-input-observation.json', {
    body: Buffer.from(JSON.stringify({
      runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
      generatedDigits: digits, controlledInsertedText: mixedText, retainedAfterInsert: inserted,
      htmlName: await mobile.getAttribute('name'),
    }, null, 2)),
    contentType: 'application/json',
  });
  await expect(page).toHaveURL(/\/add_worker$/);
});

test('SCA-WORKER-11 Password field masks demonstration input', async ({ page }, info) => {
  const data = generatedData(info, 'SCA-WORKER-11');
  await openAddWorker(page);
  await info.attach('generated-worker-data.json', {
    body: Buffer.from(JSON.stringify({
      runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed, email: data.email,
      demoPassword: '[omitted; no real credential was used]',
    }, null, 2)),
    contentType: 'application/json',
  });
  const email = page.getByPlaceholder('E-mail Address');
  const password = page.getByPlaceholder('Password');
  await email.fill(data.email);
  await email.press('Tab');
  await expect(password).toBeFocused();
  await password.fill(data.demoPassword);
  const inputType = await password.getAttribute('type');
  await password.fill('');
  expect(inputType, 'Password field type after demonstration input').toBe('password');
});

test('SCA-WORKER-12 mobile controls and visible images fit @mobile', async ({ page }, info) => {
  await openAddWorker(page, true);
  const geometry = await page.evaluate(() => ({
    viewport: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    controls: Array.from(document.querySelectorAll(
      '#LastNameW,#FirstNameW,#UserW,#EmailW,#PassW,#MobileW,#SaveWorker,#ClearWorker',
    )).map(element => ({
      id: element.id,
      visible: element.getClientRects().length > 0,
      right: Math.round(element.getBoundingClientRect().right),
    })),
    images: Array.from(document.images).filter(image => image.getClientRects().length > 0)
      .map(image => ({
        alt: image.alt,
        loaded: image.complete && image.naturalWidth > 0,
        proportion: image.getBoundingClientRect().width / image.getBoundingClientRect().height,
        naturalProportion: image.naturalWidth / image.naturalHeight,
      })),
    mediaCount: document.querySelectorAll('video,audio,iframe').length,
  }));
  await info.attach('mobile-worker-geometry.json', {
    body: Buffer.from(JSON.stringify(geometry, null, 2)),
    contentType: 'application/json',
  });
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewport);
  expect(geometry.controls).toHaveLength(8);
  for (const control of geometry.controls) {
    expect(control.visible, control.id + ' visibility').toBe(true);
    expect(control.right, control.id + ' right edge').toBeLessThanOrEqual(geometry.viewport);
  }
  expect(geometry.images.length).toBeGreaterThan(0);
  for (const image of geometry.images) {
    expect(image.loaded).toBe(true);
    expect(image.proportion).toBeCloseTo(image.naturalProportion, 1);
  }
  expect(geometry.mediaCount).toBe(0);
});

test('SCA-WORKER-13 field entry and Clear produce no worker write or page error', async ({ page }, info) => {
  const data = generatedData(info, 'SCA-WORKER-13');
  const errors: string[] = [];
  const failedWorkerRequests: string[] = [];
  const writes = recordWorkerWrites(page);
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => {
    const url = new URL(request.url());
    if (workerListPath.test(url.pathname)) failedWorkerRequests.push(url.pathname);
  });
  await openAddWorker(page);
  const { fullUsername } = await enterRecordedOrder(page, data);
  await attachGenerated(info, data, fullUsername);
  await page.getByRole('button', { name: 'Clear' }).click();
  expect(writes, 'No worker write before Save').toEqual([]);
  expect(failedWorkerRequests, 'Worker list request failures').toEqual([]);
  expect(errors, 'Uncaught page errors').toEqual([]);
});
