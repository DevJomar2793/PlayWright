import { test as base, expect, type Locator, type Page, type Response } from '@playwright/test';
import path from 'node:path';

const stagingUrl = process.env.SCA_BASE_URL?.trim() ?? '';
const staging = URL.canParse(stagingUrl) ? new URL(stagingUrl) : undefined;
const yardEndpoint = /^\/api\/v3\/listofyard_per_user\//;
const newLotsEndpoint = /^\/api\/v5\/listoflot_for_sale$/;
const oldLotsEndpoint = /^\/api\/v4\/listoflot_for_sale\//;
const yardRows = '#DashboardYardResults > .DashboardResultList:visible';
const lotRows = '#DashboardYardResults_LFS > .DashboardResultList:visible';
const yardSubtotal = '#DashboardYardResultsTotal';
const lotSubtotal = '#DashboardYardResultsTotal_LFS';
const grandTotal = '#DashboardYardResultsTotal_GT';
const yardHeaders = ['Yard', '# of Boxes', '# of Units', '# of Units Appraised', 'Appraisal Value', 'Appraisal Complete?'];
const lotHeaders = ['LOT', '# of Boxes', '# of Units', '# of Units Appraised', 'Appraisal Value', 'Sold Amount', '# of Bids', 'Status'];

const test = base.extend({
  page: async ({ page }, use, info) => {
    await use(page);
    if (info.status === 'failed' || info.status === 'timedOut') {
      const file = path.resolve('projects/sca/screen_shots', process.env.SCA_SELLER_DASHBOARD_RUN_ID!,
        info.project.name + '-' + info.testId + '-' + info.retry + '.png');
      try {
        await page.screenshot({
          path: file,
          timeout: 10_000,
          animations: 'disabled',
          style: `
            * { color: transparent !important; -webkit-text-fill-color: transparent !important;
                text-shadow: none !important; background-image: none !important; }
            *::before, *::after { visibility: hidden !important; }
            img, svg, video, canvas, iframe, object, embed, input, textarea, select { visibility: hidden !important; }
            #DashboardSpanLabel, #DashboardSpanLabel_b, #DashboardSpanLabel_b *,
            #DashboardFields *, #DashboardFields_LFS * {
              color: #111 !important; -webkit-text-fill-color: #111 !important;
            }
          `,
        });
        info.annotations.push({ type: 'screenshot', description: file });
      } catch {
        info.annotations.push({ type: 'evidence', description: 'Sanitized screenshot unavailable.' });
      }
    }
  },
});

type RecordData = Record<string, unknown>;
type Metric = { key: string; cell: string; total: string; blankZero?: boolean };

const yardMetrics: Metric[] = [
  { key: 'number_of_box', cell: '.DashboardBox', total: '.DashboardTotalBox' },
  { key: 'number_of_units', cell: '.DashboardCats', total: '.DashboardTotalCats' },
  { key: 'number_of_units_appraised', cell: '.DashboardCatsAppraised', total: '.DashboardTotalCatsAppraised' },
  { key: 'appraisal_value', cell: '.DashboardAppraise', total: '.DashboardTotalAppraise' },
];
const lotMetrics: Metric[] = [
  { key: 'NumberOfBox', cell: '.DashboardBox_LFS', total: '.DashboardTotalBox_LFS' },
  { key: 'NumberOfUnits', cell: '.DashboardCats_LFS', total: '.DashboardTotalCats_LFS' },
  { key: 'AppraisalValue', cell: '.DashboardAppraise_LFS', total: '.DashboardTotalAppraise_LFS' },
  { key: 'SoldAmount', cell: '.DashboardSoldAmount_LFS', total: '.DashboardTotalSoldAmount_LFS', blankZero: true },
  { key: 'NumberOfBid', cell: '.DashboardBids', total: '.DashboardTotalBids' },
];
const statusLabels = new Map([['4', 'ACCEPTING BIDS'], ['5', 'PENDING'], ['7', 'SOLD']]);

const sellerOption = (page: Page) => page.getByText('Seller Account', { exact: true }).filter({ visible: true });
const switchLabel = (page: Page) => page.locator('#DashboardSpanLabel_b label.switch-dashboard');

function apiResponse(page: Page, method: string, endpoint: RegExp) {
  return page.waitForResponse(response => {
    const url = new URL(response.url());
    return (url.origin === staging?.origin || url.hostname.endsWith('.scrapcatapp.com'))
      && response.request().method() === method && endpoint.test(url.pathname);
  });
}

function documentResponse(page: Page, pathname: string) {
  return page.waitForResponse(response => {
    const url = new URL(response.url());
    return response.request().isNavigationRequest() && response.frame() === page.mainFrame()
      && url.origin === staging?.origin && url.pathname === pathname;
  });
}

test.beforeEach(() => {
  const names = ['SCA_BASE_URL', 'SCA_USERNAME', 'SCA_PASSWORD'];
  const missing = names.filter(name => !process.env[name]?.trim());
  test.skip(missing.length > 0, 'Blocked — missing environment variables: ' + missing.join(', '));
  test.skip(!staging || !/^https?:$/.test(staging.protocol) || Boolean(staging.username || staging.password),
    'Blocked — SCA_BASE_URL must be a valid HTTP(S) staging URL without embedded credentials.');
});

function enterCredential(locator: Locator, value: string) {
  // Keep credentials out of Playwright's fill-step arguments.
  return locator.evaluate((element, text) => {
    const input = element as HTMLInputElement;
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

async function reachSellerSelection(page: Page, prerequisite: boolean) {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => {
    const app = window as typeof window & {
      jQuery?: { _data: (element: Element, key: string) => { click?: unknown[] } | undefined };
    };
    const button = document.querySelector('#SignInButton');
    return document.readyState === 'complete' && button
      && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
  }, undefined, { timeout: 60_000 });

  const username = page.getByRole('textbox', { name: 'Username', exact: true });
  const password = page.getByPlaceholder('Password', { exact: true });
  await expect(username).toBeEditable();
  await expect(password).toBeEditable();
  await enterCredential(username, process.env.SCA_USERNAME!);
  await enterCredential(password, process.env.SCA_PASSWORD!);
  const [response] = await Promise.all([
    apiResponse(page, 'POST', /^\/api\/web\/signin$/),
    page.getByRole('button', { name: /Log in/ }).click(),
  ]);
  test.skip(prerequisite && response.status() !== 200, 'Blocked — seller sign-in did not return HTTP 200.');
  expect(response.status(), 'Seller sign-in HTTP status').toBe(200);

  if (prerequisite) {
    const denied = page.getByRole('dialog', { name: 'Incorrect User', exact: true });
    await expect(sellerOption(page).or(denied).first()).toBeVisible();
    test.skip(await denied.isVisible(), 'Blocked — staging rejected the configured seller session.');
  }
  await expect(page).toHaveURL('/account_selection');
  await expect(sellerOption(page)).toBeVisible();
}

async function selectSeller(page: Page) {
  const [response] = await Promise.all([documentResponse(page, '/dashboard'), sellerOption(page).click()]);
  expect(response.status(), 'Dashboard document HTTP status').toBe(200);
  await expect(page).toHaveURL('/dashboard');
  await expect(page.locator('#DashboardSpan')).toBeVisible();
  await expect(page.locator('#DashboardSpan')).toContainText('Seller Dashboard');
}

async function responseData(response: Response, label: string): Promise<RecordData> {
  expect(response.status(), label + ' HTTP status').toBe(200);
  // Avoid putting a private URL or response payload in a parsing failure.
  const body: unknown = await response.json().catch(() => undefined);
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error(label + ' must return a JSON object.');
  return body as RecordData;
}

function records(body: RecordData, property: string): RecordData[] {
  const entries = body[property];
  if (!Array.isArray(entries) || entries.some(entry => !entry || typeof entry !== 'object' || Array.isArray(entry))) {
    throw new Error(property + ' must contain an array of records.');
  }
  return entries;
}

async function openLoadedDashboard(page: Page) {
  await reachSellerSelection(page, true);
  const [yardResponse, lotResponse] = await Promise.all([
    apiResponse(page, 'GET', yardEndpoint), apiResponse(page, 'GET', newLotsEndpoint), selectSeller(page),
  ]);
  const yardData = await responseData(yardResponse, 'Yard listing');
  const lotData = await responseData(lotResponse, 'NEW lot listing');
  const yards = records(yardData, 'list_of_yard');
  const lots = records(lotData, 'Result');
  records(lotData, 'ListAppraised');
  expect(typeof lotData.Status, 'NEW lot response Status').toBe('number');
  test.skip(!yards.length || !lots.length, 'Blocked — populated seller dashboard fixture is required.');
  await expect(page.locator(yardRows)).toHaveCount(yards.length);
  await expect(page.locator(lotRows)).toHaveCount(lots.length);
  return { yards, lots };
}

async function assertHeaders(page: Page, yards: string[], lots: string[]) {
  await expect(page.locator('#DashboardSpanLabel')).toHaveText('Units Available for Sale');
  await expect(page.locator('#DashboardSpanLabel_b')).toContainText('LOTS for Sale');
  await expect(page.locator('#DashboardFields li:visible')).toHaveText(yards);
  await expect(page.locator('#DashboardFields_LFS li:visible')).toHaveText(lots);
}

async function assertRootFits(page: Page) {
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    { message: 'Dashboard document fits the viewport horizontally' }).toBe(true);
}

function rowValues(locator: Locator, cells: string[]) {
  return locator.evaluateAll((rows, selectors) => rows.map(row => selectors.map(selector =>
    row.querySelector<HTMLElement>(selector)?.innerText.trim() ?? null)), cells);
}

function comparableNumber(value: unknown) {
  const text = String(value ?? '').trim().replace(/[$,]/g, '');
  return text === '' ? Number.NaN : Number(text);
}

function sameAmount(left: number, right: number) {
  return Math.abs(left - right) < 0.005;
}

async function compareRecords(
  page: Page, options: { rows: string; subtotal: string; identity: string; identityCell: string;
    entries: RecordData[]; metrics: Metric[]; statusCell?: string },
) {
  const key = (value: unknown) => String(value ?? '').trim().toLowerCase();
  const byId = new Map(options.entries.map(entry => [key(entry[options.identity]), entry]));
  test.skip(byId.has('') || byId.size !== options.entries.length,
    'Blocked — fixture contains missing or ambiguous record identifiers.');
  const cells = [options.identityCell, ...options.metrics.map(metric => metric.cell)];
  if (options.statusCell) cells.push(options.statusCell);

  await expect.poll(async () => {
    const rows = await rowValues(page.locator(options.rows), cells);
    const errors = { identities: 0, fields: 0, statuses: 0, subtotals: 0 };
    const seen = new Set<string>();
    for (const [identity, ...values] of rows) {
      const id = key(identity);
      const entry = byId.get(id);
      if (!entry || seen.has(id)) {
        errors.identities++;
        continue;
      }
      seen.add(id);
      for (const [index, metric] of options.metrics.entries()) {
        const expected = comparableNumber(entry[metric.key]);
        const shown = values[index];
        if (metric.blankZero && shown === '' && expected === 0) continue;
        if (!sameAmount(comparableNumber(shown), expected)) errors.fields++;
      }
      const status = statusLabels.get(String(entry.Status));
      if (options.statusCell && status && values.at(-1)?.toUpperCase() !== status) errors.statuses++;
    }
    errors.identities += byId.size - seen.size;
    const [totals] = await rowValues(page.locator(options.subtotal), options.metrics.map(metric => metric.total));
    for (const [index, metric] of options.metrics.entries()) {
      const expected = options.entries.reduce((sum, entry) => sum + comparableNumber(entry[metric.key]), 0);
      if (!sameAmount(comparableNumber(totals?.[index]), expected)) errors.subtotals++;
    }
    return errors;
  }, { message: 'Record identifiers, fields, statuses and subtotals reconcile with the API' })
    .toEqual({ identities: 0, fields: 0, statuses: 0, subtotals: 0 });
}

test.describe('Seller Dashboard desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('SCA-SELLER-01 configured seller reaches account selection', async ({ page }) => {
    await reachSellerSelection(page, false);
  });

  test('SCA-SELLER-02 seller selection loads the dashboard shell', async ({ page }) => {
    await reachSellerSelection(page, true);
    await selectSeller(page);
  });

  test('SCA-SELLER-03 sidebar links are actionable and point to the expected routes', async ({ page }) => {
    await reachSellerSelection(page, true);
    await selectSeller(page);
    const sidebar = page.locator('#Sidebar');
    const links = [
      ['Dashboard', '/dashboard'], ['Marketplace', '/mp/marketplace'], ['Create a LOT', '/create_lot'],
      ['View My LOTS', '/edit_lot'], ['Edit Workers', '/edit_worker'],
    ];
    for (const [name, href] of links) {
      const link = sidebar.getByRole('link', { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', href);
      await link.click({ trial: true });
    }
  });

  test('SCA-SELLER-04 populated dashboard displays the expected section headings and columns', async ({ page }) => {
    await openLoadedDashboard(page);
    await assertHeaders(page, yardHeaders, lotHeaders);
  });

  test('SCA-SELLER-07 loaded records and totals reconcile with dashboard APIs', async ({ page }) => {
    const { yards, lots } = await openLoadedDashboard(page);
    await compareRecords(page, {
      rows: yardRows, subtotal: yardSubtotal, identity: 'yard_city_nickname',
      identityCell: '.DashboardReference', entries: yards, metrics: yardMetrics,
    });
    await compareRecords(page, {
      rows: lotRows, subtotal: lotSubtotal, identity: 'LotCode', identityCell: '.DashboardReference_LFS',
      entries: lots, metrics: lotMetrics, statusCell: '.DashboardAppraiseStatus_b',
    });

    const metrics = [lotMetrics[0], lotMetrics[1], lotMetrics[3], lotMetrics[4]];
    await expect.poll(async () => {
      const [yard, lot, combined] = await Promise.all([
        rowValues(page.locator(yardSubtotal), yardMetrics.slice(0, 2).map(metric => metric.total)),
        rowValues(page.locator(lotSubtotal), metrics.map(metric => metric.total)),
        rowValues(page.locator(grandTotal), metrics.map(metric => metric.total)),
      ]);
      return metrics.every((_, index) => sameAmount(comparableNumber(combined[0]?.[index]),
        comparableNumber(lot[0]?.[index]) + (index < 2 ? comparableNumber(yard[0]?.[index]) : 0)));
    }, { message: 'Combined box, unit, sold amount and bid totals reconcile' }).toBe(true);
  });

  test('SCA-SELLER-08 NEW and OLD switch reloads the lot list independently of yards', async ({ page }) => {
    const { lots } = await openLoadedDashboard(page);
    const label = switchLabel(page);
    const checkbox = label.locator('input[type="checkbox"]');
    const rows = page.locator(lotRows);
    const yard = page.locator(yardRows + ', ' + yardSubtotal);
    await expect(page.locator(yardSubtotal)).toBeVisible();
    const originalYard = await yard.allInnerTexts();
    const oldMode = {
      label: 'OLD', endpoint: oldLotsEndpoint, list: 'list_of_yard',
      id: 'lot_id', metrics: ['number_of_box', 'number_of_units', 'number_of_bid'],
    };
    const newMode = {
      label: 'NEW', endpoint: newLotsEndpoint, list: 'Result',
      id: 'LotCode', metrics: ['NumberOfBox', 'NumberOfUnits', 'NumberOfBid'],
    };

    async function assertActiveMode(mode: typeof newMode) {
      const active = label.getByText(mode.label, { exact: true });
      await expect(checkbox).toBeChecked({ checked: mode.label === 'NEW' });
      await expect(active).toBeVisible();
    }

    async function assertLotData(mode: typeof newMode, entries: RecordData[]) {
      const key = (value: unknown) => String(value ?? '').trim().toLowerCase();
      const expected = new Map(entries.map(entry => [key(entry[mode.id]), entry]));
      await expect(rows).toHaveCount(entries.length);
      await expect.poll(async () => {
        const values = await rowValues(rows, [
          '.DashboardReference_LFS', '.DashboardBox_LFS', '.DashboardCats_LFS', '.DashboardBids',
        ]);
        const matched = new Set<string>();
        return values.every(([identity, ...metrics]) => {
          const id = key(identity);
          const entry = expected.get(id);
          if (!id || !entry || matched.has(id)) return false;
          matched.add(id);
          return mode.metrics.every((metric, index) =>
            sameAmount(comparableNumber(metrics[index]), comparableNumber(entry[metric])));
        }) && matched.size === entries.length;
      }, { message: mode.label + ' LOT identifiers, box counts, unit counts and bid counts match the response' })
        .toBe(true);
    }

    await expect(checkbox).toBeEnabled();
    await expect(label.getByText('NEW', { exact: true })).toBeAttached();
    await expect(label.getByText('OLD', { exact: true })).toBeAttached();
    await assertActiveMode(newMode);
    await assertLotData(newMode, lots);

    for (const mode of [oldMode, newMode]) {
      const priorRow = await rows.count() ? await rows.first().elementHandle() : undefined;
      try {
        const [response] = await Promise.all([apiResponse(page, 'GET', mode.endpoint), label.click()]);
        const data = await responseData(response, mode.label + ' lot listing');
        await assertActiveMode(mode);
        // Wait for the previous list to clear even when the two responses have the same row count.
        await priorRow?.waitForElementState('hidden');
        const entries = records(data, mode.list);
        await assertLotData(mode, entries);
        if (entries.length) await expect(page.locator(lotSubtotal)).toBeVisible();
        await expect.poll(async () => {
          const currentYard = await yard.allInnerTexts();
          return currentYard.length === originalYard.length
            && currentYard.every((line, index) => line === originalYard[index]);
        }, { message: 'Yard row contents and subtotal remain unchanged after switching to ' + mode.label }).toBe(true);
      } finally {
        await priorRow?.dispose();
      }
    }
  });

  test('SCA-SELLER-09 account menu exposes its options and closes with the caret', async ({ page }) => {
    await reachSellerSelection(page, true);
    await selectSeller(page);
    const caret = page.locator('#User .ArrowSetting');
    const menu = page.locator('#Settings');
    await expect(menu).toBeHidden();
    await caret.click();
    await expect(menu).toBeVisible();
    await expect(menu.locator('> ul > li:visible')).toHaveText([
      'Account Selection', 'Account Settings', 'Change Username', 'Change Password', 'Sign out',
    ]);
    for (const [name, href] of [
      ['Account Selection', '/account_selection'], ['Change Username', '/change_username'],
      ['Change Password', '/change_password'],
    ]) {
      const link = menu.getByRole('link', { name, exact: true });
      await expect(link).toHaveAttribute('href', href);
      await link.click({ trial: true });
    }
    await menu.locator('.AccountSettings').click({ trial: true });
    await menu.locator('.SignOut_top').click({ trial: true });
    await caret.click();
    await expect(menu).toBeHidden();
  });

  test('SCA-SELLER-10 desktop dashboard fits the viewport', async ({ page }) => {
    await openLoadedDashboard(page);
    await expect(page.locator('#Sidebar')).toBeVisible();
    await assertHeaders(page, yardHeaders, lotHeaders);
    await assertRootFits(page);
    await expect.poll(() => page.locator('#DashboardFields li:visible, #DashboardFields_LFS li:visible')
      .evaluateAll(cells => cells.every(cell => {
        const bounds = cell.getBoundingClientRect();
        return bounds.left >= 0 && bounds.right <= window.innerWidth;
      })), { message: 'Desktop column boxes fit the viewport' }).toBe(true);
  });

  test('SCA-SELLER-11 tablet layout shows both full column sets', async ({ page }, info) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await openLoadedDashboard(page);
    await expect(page.locator('#Sidebar')).toBeVisible();
    await assertHeaders(page, yardHeaders, lotHeaders);
    await assertRootFits(page);

    const widths = await page.locator('#DashboardFields_LFS, #DashboardYardResults_LFS, #DashboardYardResultsTotal_LFS')
      .evaluateAll(regions => regions.map(region => {
        const bounds = region.getBoundingClientRect();
        return { region: region.id, left: bounds.left, right: bounds.right,
          clientWidth: region.clientWidth, scrollWidth: region.scrollWidth };
      }));
    await info.attach('Tablet lot header, row and subtotal measurements', {
      body: JSON.stringify(widths, null, 2), contentType: 'application/json',
    });
  });
});

test('SCA-SELLER-12 mobile dashboard shows the compact columns', { tag: '@mobile' }, async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openLoadedDashboard(page);
  await expect(page.locator('#Sidebar')).toBeHidden();
  await assertHeaders(page, ['Yard', '# of Units'], ['LOT', '# of Units', 'Status']);
  await expect(page.locator('#User .ArrowSetting')).toBeVisible();
  await expect(switchLabel(page)).toBeVisible();
  await assertRootFits(page);
});
