import { test, expect, type Locator, type Page, type Response, type TestInfo } from '@playwright/test';
import { createHash } from 'node:crypto';
import path from 'node:path';

const baseURL = process.env.SCA_BASE_URL?.trim() ?? '';
const staging = URL.canParse(baseURL) ? new URL(baseURL) : undefined;
const readyPath = /^\/api\/v2\/list_of_ready_for_sale_per_seller\//;

test.beforeEach(() => {
  const missing = ['SCA_BASE_URL', 'SCA_USERNAME', 'SCA_PASSWORD']
    .filter(name => !process.env[name]?.trim());
  test.skip(missing.length > 0, 'Blocked: missing environment variables: ' + missing.join(', '));
  test.skip(!staging || staging.protocol !== 'https:'
    || staging.hostname !== 'www-test.scrapcatapp.com'
    || !!staging.username || !!staging.password,
    'Blocked: SCA_BASE_URL must identify the authorized SCA staging site.');
});

test.afterEach(async ({ page }, info) => {
  if (info.status !== 'failed' && info.status !== 'timedOut') return;
  const runId = process.env.SCA_LOT_RUN_ID;
  if (!runId) return;
  const file = path.resolve('projects/sca/screen_shots', runId,
    info.project.name + '-' + info.testId + '-' + info.retry + '.png');
  try {
    await page.screenshot({
      path: file,
      timeout: 10_000,
      animations: 'disabled',
      style: '* { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; background-image: none !important; } *::before, *::after, img, svg, video, canvas, iframe, input, textarea, select { visibility: hidden !important; }',
    });
    info.annotations.push({ type: 'screenshot', description: file });
  } catch {
    info.annotations.push({ type: 'evidence', description: 'Sanitized failure screenshot unavailable.' });
  }
});

function responseFor(page: Page, method: string, pathname: RegExp): Promise<Response> {
  return page.waitForResponse(response => {
    const url = new URL(response.url());
    return response.request().method() === method && pathname.test(url.pathname)
      && url.hostname.endsWith('scrapcatapp.com');
  });
}

function recordWrites(page: Page): string[] {
  const writes: string[] = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.hostname.endsWith('scrapcatapp.com') && !['GET', 'HEAD', 'OPTIONS'].includes(request.method())
      && !url.pathname.startsWith('/cdn-cgi/rum') && !url.pathname.endsWith('/signin')) {
      writes.push(request.method() + ' ' + url.pathname);
    }
  });
  return writes;
}

async function fillSecret(field: Locator, value: string) {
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
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await fillSecret(page.getByRole('textbox', { name: 'Username' }), process.env.SCA_USERNAME!);
  await fillSecret(page.getByPlaceholder('Password', { exact: true }), process.env.SCA_PASSWORD!);
  const [signIn] = await Promise.all([
    responseFor(page, 'POST', /^\/api\/web\/signin$/),
    page.getByRole('button', { name: /Log in/ }).click(),
  ]);
  expect(signIn.status(), 'Seller sign-in HTTP status').toBe(200);
  await expect(page).toHaveURL(/\/account_selection$/);
  await page.getByText('Seller Account', { exact: true }).filter({ visible: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.locator('#DashboardSpan')).toContainText('Seller Dashboard');
}

async function openCreateLot(page: Page, direct = false) {
  await signInAsSeller(page);
  const ready = responseFor(page, 'GET', readyPath);
  if (direct) await page.goto('/create_lot');
  else await page.getByRole('link', { name: 'Create a LOT' }).click();
  await expect(page).toHaveURL(/\/create_lot$/);
  const response = await ready;
  expect(response.status(), 'Ready-for-sale listing HTTP status').toBe(200);
  await expect(page.getByText('List of Closed Boxes Ready for Sale:')).toBeVisible();
  return response;
}

function readyCheckboxes(page: Page) {
  return page.locator('input[name="BRFS_check"]');
}

function generatedToken(info: TestInfo, purpose: string) {
  const runId = process.env.SCA_LOT_RUN_ID;
  if (!runId) throw new Error('SCA_LOT_RUN_ID is unavailable.');
  return createHash('sha256')
    .update([runId, info.project.name, info.testId, purpose].join(':'))
    .digest('hex').slice(0, 12);
}

async function randomReadyBox(page: Page, info: TestInfo) {
  const candidates = page.locator('input[name="BRFS_check"]:enabled:visible');
  await expect(candidates.first()).toBeVisible();
  const count = await candidates.count();
  const index = Number.parseInt(generatedToken(info, 'ready-box').slice(0, 8), 16) % count;
  const checkbox = candidates.nth(index);
  await expect(checkbox).toBeVisible();
  const code = (await checkbox.locator('xpath=ancestor::ul[1]/li[2]').innerText()).trim();
  expect(code, 'Ready box code').not.toBe('');
  await info.attach('generated-ready-box-selection.json', {
    body: Buffer.from(JSON.stringify({
      runId: process.env.SCA_LOT_RUN_ID,
      selectionToken: generatedToken(info, 'ready-box'),
      candidateCount: count,
      selectedIndex: index,
      source: 'visible enabled ready-for-sale checkbox; no lot POST',
    })),
    contentType: 'application/json',
  });
  return { checkbox, code };
}

async function openPendingLot(page: Page, alreadySignedIn = false) {
  if (!alreadySignedIn) await signInAsSeller(page);
  if (alreadySignedIn) await page.goto('/edit_lot');
  else await page.getByRole('link', { name: 'View My LOTS' }).click();
  await expect(page).toHaveURL(/\/edit_lot$/);
  const pending = page.getByRole('row').filter({
    has: page.getByRole('cell', { name: 'PENDING', exact: true }),
  }).first();
  await expect(page.getByRole('columnheader', { name: /Status/ }).first()).toBeVisible();
  await expect(page.locator('table').last().getByRole('row').nth(1)).toBeVisible();
  test.skip(await pending.count() === 0,
    'Blocked: this seller has no pending lot available for read-only inspection.');
  await pending.getByRole('link').first().click();
  await expect(page).toHaveURL(/\/lot\/\d+$/);
  await expect(page.getByText('(PENDING)', { exact: true })).toBeVisible();
}

test('SCA-LOT-01 seller entry and Create a LOT navigation', async ({ page }) => {
  // Arrange: beforeEach validates the authorized seller environment.
  // Act: follow the recorded navigation.
  await openCreateLot(page);
  // Assert: both the page and seller navigation rendered.
  await expect(page.getByText('Create LOT for Sale')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).toBeVisible();
});

test('SCA-LOT-02 ready box rows and displayed totals', async ({ page }) => {
  // Arrange/Act: capture the listing request before navigating.
  const response = await openCreateLot(page);
  const boxes = readyCheckboxes(page);
  await expect(boxes.first()).toBeVisible();
  const totals = await boxes.evaluateAll(inputs => {
    const rows = inputs.map(input => input.closest('ul')?.querySelectorAll(':scope > li') ?? []);
    const number = (value: string | null | undefined) => Number((value ?? '').replace(/[^0-9.-]/g, '')) || 0;
    return {
      count: rows.length,
      units: rows.reduce((sum, cells) => sum + number(cells[3]?.textContent), 0),
      feu: rows.reduce((sum, cells) => sum + number(cells[4]?.textContent), 0),
    };
  });
  const totalRow = page.locator('ul').filter({ has: page.locator('li').filter({ hasText: /^Total$/ }) })
    .filter({ hasText: String(totals.count) }).first();
  await expect(totalRow).toBeVisible();
  const cells = await totalRow.locator(':scope > li').allInnerTexts();
  expect(Number(cells[1]), 'Displayed box total').toBe(totals.count);
  expect(Number(cells[3]), 'Displayed unit total').toBe(totals.units);
  expect(Number(cells[4]), 'Displayed FEU total').toBeCloseTo(totals.feu, 2);
  // Response-body field mapping was unavailable in MCP exploration.
  expect(response.ok()).toBe(true);
});

test('SCA-LOT-03 selecting and removing a box updates the local list', async ({ page }, info) => {
  await openCreateLot(page);
  const { checkbox, code } = await randomReadyBox(page, info);
  const writes = recordWrites(page);
  await checkbox.check();
  await expect(checkbox).toBeChecked();
  await expect(page.getByText(code, { exact: true })).toHaveCount(2);
  await checkbox.uncheck();
  await expect(checkbox).not.toBeChecked();
  await expect(page.getByText(code, { exact: true })).toHaveCount(1);
  // Verify the selected-list totals independently from the ready-list totals.
  const selectedTotals = page.locator('ul').filter({
    has: page.locator('li').filter({ hasText: /^Total$/ }),
  }).last();
  const assertSelectedTotals = async (count: number, units: number, feu: number) => {
    await expect(async () => {
      const cells = await selectedTotals.locator(':scope > li').allInnerTexts();
      expect(Number(cells[1]), 'Selected box count').toBe(count);
      expect(Number(cells[3]), 'Selected unit total').toBe(units);
      expect(Number(cells[4]), 'Selected FEU total').toBeCloseTo(feu, 2);
    }).toPass({ timeout: 60_000 });
  };
  await assertSelectedTotals(0, 0, 0);
  const candidates = page.locator('input[name="BRFS_check"]:enabled:visible');
  if (await candidates.count() >= 2) {
    const otherIndex = await candidates.evaluateAll((elements, selectedCode) =>
      elements.findIndex(element => element.closest('ul')?.querySelectorAll(':scope > li')[1]?.textContent?.trim() !== selectedCode), code);
    const pair = [checkbox, candidates.nth(otherIndex)];
    let units = 0;
    let feu = 0;
    for (const box of pair) {
      const cells = await box.locator('xpath=ancestor::ul[1]').locator(':scope > li').allInnerTexts();
      units += Number(cells[3].replace(/[^0-9.-]/g, ''));
      feu += Number(cells[4].replace(/[^0-9.-]/g, ''));
      await box.check();
      await expect(page.getByText(cells[1].trim(), { exact: true })).toHaveCount(2);
    }
    await assertSelectedTotals(2, units, feu);
    for (const box of pair) await box.uncheck();
    await assertSelectedTotals(0, 0, 0);
  } else {
    info.annotations.push({ type: 'blocked', description: 'Two-box subscenario unavailable: fewer than two enabled ready boxes.' });
  }
  expect(writes, 'Selection must not write lot data').toEqual([]);
});

test('SCA-LOT-04 empty selection does not create a lot', async ({ page }, info) => {
  await openCreateLot(page);
  await expect(readyCheckboxes(page).first()).not.toBeChecked();
  const writes = recordWrites(page);
  await page.getByRole('button', { name: /Specify LOT Terms and Post on/ }).click();
  await expect(page).toHaveURL(/\/create_lot$/);
  expect(writes, 'Empty selection must not create a lot').toEqual([]);
  const dialog = page.getByRole('dialog');
  if (await dialog.isVisible()) {
    info.annotations.push({ type: 'observation', description: 'Empty selection opened a dialog: ' +
      (await dialog.innerText()).replace(/\s+/g, ' ').slice(0, 180) });
  }
});

test('SCA-LOT-05 create confirmation can be dismissed safely', async ({ page }, info) => {
  await openCreateLot(page);
  const { checkbox, code } = await randomReadyBox(page, info);
  await checkbox.check();
  const writes = recordWrites(page);
  await page.getByRole('button', { name: /Specify LOT Terms and Post on/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Create a LOT' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Save and Go to Term Sheet' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/create_lot$/);
  await expect(checkbox).toBeChecked();
  await expect(page.getByText(code, { exact: true })).toHaveCount(2);
  expect(writes, 'Cancel must not create a lot').toEqual([]);
});

test('SCA-LOT-12 Cancel LOT dialog can be dismissed safely', async ({ page }, info) => {
  await openPendingLot(page);
  const writes = recordWrites(page);
  await page.getByRole('button', { name: /Click Here for More Options/ }).click();
  await page.getByRole('listitem').filter({ hasText: 'Cancel LOT' }).click();
  const dialog = page.getByRole('dialog', { name: 'Cancel LOT' });
  await expect(dialog).toBeVisible();
  const reason = dialog.getByRole('textbox');
  await expect(reason).toBeVisible();
  const marker = 'QA automation cancellation ' + generatedToken(info, 'cancel-reason');
  await reason.fill(marker);
  await expect(reason).toHaveText(marker);
  await info.attach('generated-cancel-reason.json', {
    body: Buffer.from(JSON.stringify({
      runId: process.env.SCA_LOT_RUN_ID, marker, submitted: false,
    })),
    contentType: 'application/json',
  });
  await expect(dialog.getByRole('button', { name: 'Cancel LOT', exact: true })).toBeVisible();
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText('(PENDING)', { exact: true })).toBeVisible();
  expect(writes, 'Dismissal must not cancel a lot').toEqual([]);
});

test('SCA-LOT-14 create-lot resources and action reachability @mobile', async ({ page }) => {
  await openCreateLot(page, true);
  const notice = page.getByRole('dialog', { name: 'ScrapCATapp Info' });
  if (await notice.isVisible()) {
    await expect(notice).toContainText('Optimized for Chrome');
    await notice.getByRole('button', { name: 'Ok' }).click();
    await expect(notice).toBeHidden();
  }
  const visuals = await page.evaluate(() => ({
    viewport: innerWidth,
    width: document.documentElement.scrollWidth,
    images: Array.from(document.images).filter(image => image.getClientRects().length > 0)
      .map(image => ({
        loaded: image.complete && image.naturalWidth > 0,
        proportion: image.getBoundingClientRect().width / image.getBoundingClientRect().height,
        nativeProportion: image.naturalWidth / image.naturalHeight,
      })),
    media: document.querySelectorAll('video,audio,iframe').length,
  }));
  expect(visuals.width, 'Document must fit viewport').toBeLessThanOrEqual(visuals.viewport);
  expect(visuals.images.length, 'At least one visible image').toBeGreaterThan(0);
  for (const image of visuals.images) {
    expect(image.loaded, 'Visible image must load').toBe(true);
    expect(image.proportion, 'Image proportion').toBeCloseTo(image.nativeProportion, 1);
  }
  expect(visuals.media, 'No embedded media was observed in this flow').toBe(0);
  await expect(readyCheckboxes(page).first()).toBeVisible();
  await expect(page.getByRole('button', { name: /Specify LOT Terms and Post on/ })).toBeVisible();
});

test('SCA-LOT-14 pending term-sheet reachability @mobile', async ({ page }) => {
  await signInAsSeller(page);
  await openPendingLot(page, true);
  await expect(page.locator('#bidstarts')).toBeVisible();
  const geometry = await page.evaluate(() => ({
    viewport: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
  }));
  expect(geometry.documentWidth, 'Pending term sheet must fit viewport')
    .toBeLessThanOrEqual(geometry.viewport);
});

test('SCA-LOT-15 required requests and console errors', async ({ page }, info) => {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => {
    const url = new URL(request.url());
    if (readyPath.test(url.pathname)) failed.push(url.pathname);
  });
  await openCreateLot(page);
  const { checkbox } = await randomReadyBox(page, info);
  await checkbox.check();
  await page.getByRole('button', { name: /Specify LOT Terms and Post on/ }).click();
  await expect(page.getByRole('dialog', { name: 'Create a LOT' })).toBeVisible();
  await page.getByRole('dialog', { name: 'Create a LOT' })
    .getByRole('button', { name: 'Cancel', exact: true }).click();
  expect(errors, 'No uncaught page errors').toEqual([]);
  expect(failed, 'Ready-box request did not fail').toEqual([]);
});
