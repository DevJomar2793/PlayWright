import { expect, test, type Dialog, type Locator, type Page, type Request, type Response } from '@playwright/test';
import { createHash } from 'node:crypto';
import { multisetMismatchCounts } from './private-comparison';

const origin = 'https://cdb.dev.ckt.ph';
const templatePath = '/api/tradeshows/attendee-import-template';
const expectedBodyKeys = ['companies', 'contacts', 'source', 'tags', 'total', 'tradeshows'];
const columns = ['First name', 'Last name', 'Email', 'Company', 'City', 'State', 'Tradeshows', 'Country', 'Actions'];

// Polling boolean conditions preserves Playwright's bounded waiting while
// preventing locator matcher accessibility snapshots from exposing table rows.
async function expectVisible(locator: Locator) {
  await expect.poll(() => locator.isVisible()).toBe(true);
}

async function expectDisabled(locator: Locator, disabled: boolean) {
  await expect.poll(() => locator.isDisabled()).toBe(disabled);
}

async function expectAttribute(locator: Locator, name: string, value: string) {
  await expect.poll(async () => (await locator.getAttribute(name)) === value).toBe(true);
}

async function expectValue(locator: Locator, value: string) {
  await expect.poll(async () => (await locator.inputValue()) === value).toBe(true);
}

async function expectURL(page: Page, path: string) {
  await expect.poll(() => page.url() === `${origin}${path}`).toBe(true);
}

type Contact = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  company: string;
  city: string;
  state: string;
  country: string;
  tradeshows: string[];
};

function clean(value: string | null | undefined) {
  const text = (value || '').trim();
  return ['—', '–', '-'].includes(text) ? '' : text;
}

function generatedCountryCode() {
  const seed = process.env.CDB_ATTENDEES_RUN_ID || 'read-only';
  const bytes = createHash('sha256').update(seed).digest();
  return String.fromCharCode(65 + bytes[0] % 26, 65 + bytes[1] % 26);
}

function apiRowKey(contact: Contact) {
  return JSON.stringify([
    clean(contact.first_name), clean(contact.last_name), clean(contact.email),
    clean(contact.company), clean(contact.city), clean(contact.state),
    [...contact.tradeshows].map(clean).sort(), clean(contact.country),
  ]);
}

function canonicalRecord(value: unknown): string {
  const sortKeys = (item: unknown): unknown => {
    if (Array.isArray(item)) return item.map(sortKeys);
    if (item && typeof item === 'object')
      return Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b))
        .map(([key, nested]) => [key, sortKeys(nested)]));
    return item;
  };
  return JSON.stringify(sortKeys(value));
}

async function visibleRowKeys(page: Page) {
  return page.locator('tbody tr').evaluateAll(rows => rows
    .filter(row => row.querySelectorAll('td').length === 9)
    .map(row => {
      const cells = [...row.querySelectorAll('td')];
      const normalize = (value: string | null | undefined) => {
        const text = (value || '').trim();
        return ['—', '–', '-'].includes(text) ? '' : text;
      };
      return JSON.stringify([
        normalize(cells[0].querySelector('strong')?.textContent),
        normalize(cells[1].textContent),
        normalize(cells[2].textContent),
        normalize(cells[3].textContent),
        normalize(cells[4].textContent),
        normalize(cells[5].textContent),
        [...cells[6].querySelectorAll('.tag-list > .tag')].map(tag => normalize(tag.textContent)).sort(),
        normalize(cells[7].textContent),
      ]);
    }));
}

async function paginationState(page: Page) {
  return page.evaluate(() => {
    const summary = document.querySelector('.table-footer > span')?.textContent?.trim() || '';
    const range = summary.match(/^Showing (\d+)[–-](\d+) of (\d+) attendees$/);
    const numbers = [...document.querySelectorAll('button[aria-label^="Page "]')]
      .map(button => Number(button.getAttribute('aria-label')?.match(/^Page (\d+)$/)?.[1]))
      .filter(Number.isInteger);
    return {
      current: Number(document.querySelector('button[aria-current="page"]')?.textContent?.trim()),
      start: range ? Number(range[1]) : 0,
      end: range ? Number(range[2]) : 0,
      total: range ? Number(range[3]) : 0,
      rows: [...document.querySelectorAll('tbody tr')]
        .filter(row => row.querySelectorAll('td').length === 9).length,
      uiPages: numbers.length ? Math.max(...numbers) : 0,
    };
  });
}

async function waitForPage(page: Page, index: number, total: number, pageSize: number) {
  const start = (index - 1) * pageSize + 1;
  const end = Math.min(index * pageSize, total);
  await expect.poll(async () => {
    const state = await paginationState(page);
    return state.current === index && state.start === start && state.end === end &&
      state.total === total && state.rows === end - start + 1;
  }).toBe(true);
}

async function openContacts(page: Page) {
  const pending = page.waitForResponse(response => {
    const url = new URL(response.url());
    return url.origin === origin && url.pathname === '/api/contacts' &&
      response.request().method() === 'GET';
  });
  await page.goto('/contacts');
  const browserResponse = await pending;
  expect(browserResponse.status(), 'Browser contacts GET status').toBe(200);
  await expectVisible(page.getByRole('heading', { name: 'All attendees' }));
  test.info().annotations.push({ type: 'sanitized browser API validation',
    description: 'Browser GET /api/contacts HTTP 200' });
  return readContacts(page);
}

async function readContacts(page: Page) {
  // A fresh authenticated read avoids navigation-dependent response-body timing.
  const response = await page.context().request.get(`${origin}/api/contacts`);
  expect(response.status(), 'Direct contacts GET status').toBe(200);
  const body: unknown = await response.json();
  expect(body && typeof body === 'object' && !Array.isArray(body)).toBeTruthy();
  const data = body as Record<string, unknown>;
  for (const key of expectedBodyKeys)
    expect(Object.hasOwn(data, key), `Contacts response has ${key}`).toBe(true);
  expect(Array.isArray(data.contacts), 'Contacts array').toBe(true);
  expect(Number.isInteger(data.total), 'Integer total').toBe(true);
  const contacts = data.contacts as Contact[];
  expect(data.total, 'Total equals source record count').toBe(contacts.length);
  const ids = contacts.map(contact => contact.id);
  expect(ids.every(id => typeof id === 'string' && id.length > 0), 'Nonempty contact IDs').toBe(true);
  expect(new Set(ids).size, 'Unique contact IDs').toBe(ids.length);
  for (const contact of contacts) {
    for (const key of ['first_name', 'last_name', 'email', 'company', 'city', 'state', 'country'])
      expect(typeof contact[key as keyof Contact], `Contact ${key} type`).toBe('string');
    expect(Array.isArray(contact.tradeshows), 'Contact tradeshows array').toBe(true);
  }
  test.info().annotations.push({ type: 'sanitized API validation',
    description: `Direct GET /api/contacts HTTP 200; records=${contacts.length}; uniqueIds=${ids.length}` });
  return contacts;
}

async function collectAllRows(page: Page, total: number) {
  await expect.poll(async () => {
    const state = await paginationState(page);
    return state.current === 1 && state.start === 1 && state.total === total &&
      state.rows > 0 && state.end === state.rows && state.uiPages > 0;
  }).toBe(true);
  const firstState = await paginationState(page);
  const pageSize = firstState.rows;
  expect(pageSize, 'Observed page size is positive when the dataset is nonempty').toBeGreaterThan(0);
  const totalPages = Math.ceil(total / pageSize);
  expect(firstState.uiPages, 'UI page count matches API total and observed page size').toBe(totalPages);
  const pageRows = [await visibleRowKeys(page)];
  const rows = [...pageRows[0]];
  await expectDisabled(page.getByRole('button', { name: 'Previous page' }), true);
  for (let index = 2; index <= totalPages; index++) {
    const next = page.getByRole('button', { name: 'Next page' });
    await expectDisabled(next, false);
    await next.click();
    await waitForPage(page, index, total, pageSize);
    const currentRows = await visibleRowKeys(page);
    pageRows.push(currentRows);
    rows.push(...currentRows);
  }
  await expectDisabled(page.getByRole('button', { name: 'Next page' }), true);
  expect(rows.length, 'Rows across all pages').toBe(total);
  return { rows, pageRows, pageSize, totalPages, uiPages: firstState.uiPages };
}

function expectSameRows(actual: string[], expected: string[]) {
  // Keep complete eight-column values in memory; assertion output contains counts only.
  expect(multisetMismatchCounts(actual, expected), 'Eight-column row values and multiplicities')
    .toEqual({ missing: 0, unexpected: 0 });
}

async function waitForSameRows(page: Page, expected: string[]) {
  await expect.poll(async () => multisetMismatchCounts(await visibleRowKeys(page), expected),
    'Revisited page retains its eight-column rows and multiplicities')
    .toEqual({ missing: 0, unexpected: 0 });
}

function safePath(pathname: string) {
  if (['/api/contacts', '/api/session', '/api/companies', '/api/session/login', templatePath,
    '/contacts', '/login', '/authorization', '/media-library', '/templates'].includes(pathname))
    return pathname;
  if (pathname.startsWith('/_next/static/')) return '[static asset]';
  if (pathname.startsWith('/api/')) return '[other API route]';
  return '[other route]';
}

function safeFailureReason(reason: string) {
  const known = reason.match(/\b(?:net::ERR_[A-Z_]+|NS_BINDING_ABORTED|cancelled|blockedbyclient)\b/i);
  return known?.[0] || `[redacted; fingerprint=${createHash('sha256').update(reason).digest('hex').slice(0, 12)}]`;
}

function safeSource(url: string) {
  try { return safePath(new URL(url).pathname); }
  catch { return '[unknown source]'; }
}

test.beforeEach(async ({ context, page }) => {
  if (!process.env.CDB_BASE_URL || new URL(process.env.CDB_BASE_URL).origin !== origin)
    throw new Error('Blocked: unapproved CDB Staging target');
  const writes: string[] = [];
  const networkFailures: string[] = [];
  const unclassifiedCancellations: string[] = [];
  const apiStatuses: string[] = [];
  const apiRequests: string[] = [];
  const consoleErrors: string[] = [];
  const unexpectedDialogs: string[] = [];
  const navigationCancellations: string[] = [];
  let navigation: { from: string; to: string } | undefined;
  await context.route('**/*', async route => {
    const request = route.request();
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method())) return route.continue();
    writes.push(`${request.method()} ${safePath(new URL(request.url()).pathname)}`);
    return route.abort('blockedbyclient');
  });
  const onRequest = (request: Request) => {
    const requested = new URL(request.url());
    if (requested.origin === origin && requested.pathname.startsWith('/api/'))
      apiRequests.push(`${request.method()} ${safePath(requested.pathname)}`);
    if (!request.isNavigationRequest() || request.frame() !== page.mainFrame()) return;
    const destination = requested;
    const from = new URL(page.url());
    if (destination.origin === origin && from.origin === origin && destination.pathname !== from.pathname)
      navigation = { from: from.pathname, to: destination.pathname };
  };
  const onResponse = (response: Response) => {
    const url = new URL(response.url());
    if (url.origin === origin && url.pathname.startsWith('/api/'))
      apiStatuses.push(`${response.request().method()} ${safePath(url.pathname)} ${response.status()}`);
  };
  const onFailure = (request: Request) => {
    const url = new URL(request.url());
    const reason = request.failure()?.errorText || 'unknown';
    const headers = request.headers();
    let referer: URL | undefined;
    try { if (headers.referer) referer = new URL(headers.referer); } catch { /* Unclassified below. */ }
    const current = new URL(page.url());
    const cancelled = ['cancelled', 'NS_BINDING_ABORTED', 'net::ERR_ABORTED'].includes(reason);
    // MCP verified these headers on Next.js route fetches started from /contacts.
    // A main-frame navigation request establishes intent to leave, even before
    // page.url() changes. Never discard a prefetch targeting the destination.
    const abandonedPrefetch = cancelled && request.method() === 'GET' &&
      url.origin === origin && !url.pathname.startsWith('/api/') &&
      request.resourceType() === 'fetch' && !request.isNavigationRequest() &&
      headers['next-router-prefetch'] === '1' && headers.rsc === '1' &&
      referer?.origin === origin && referer.pathname === navigation?.from &&
      navigation.to !== navigation.from && url.pathname !== navigation.to;
    const detail = `browser=${test.info().project.name}; method=${request.method()}; ` +
      `resource=${request.resourceType()}; path=${safePath(url.pathname)}; ` +
      `reason=${safeFailureReason(reason)}; navigation=${request.isNavigationRequest()}; ` +
      `routerPrefetch=${headers['next-router-prefetch'] === '1'}; ` +
      `rsc=${headers.rsc === '1'}; referer=${safePath(referer?.pathname || '')}; ` +
      `current=${safePath(current.pathname)}; navFrom=${safePath(navigation?.from || '')}; ` +
      `navTo=${safePath(navigation?.to || '')}`;
    if (abandonedPrefetch) navigationCancellations.push(detail);
    else if (cancelled && !url.pathname.startsWith('/api/') && !request.isNavigationRequest())
      unclassifiedCancellations.push(detail);
    else networkFailures.push(detail);
  };
  const onConsole = (message: import('@playwright/test').ConsoleMessage) => {
    if (message.type() === 'error') {
      const location = message.location();
      const source = safeSource(location.url);
      const fingerprint = createHash('sha256').update(message.text()).digest('hex').slice(0, 12);
      consoleErrors.push(`browser=${test.info().project.name}; source=${source}:${location.lineNumber}:${location.columnNumber}; messageFingerprint=${fingerprint}`);
    }
  };
  const onDialog = (dialog: Dialog) => {
    unexpectedDialogs.push(dialog.type());
    void dialog.dismiss().catch(() => { /* The unexpected dialog is reported in afterEach. */ });
  };
  page.on('request', onRequest);
  page.on('response', onResponse);
  page.on('requestfailed', onFailure);
  page.on('console', onConsole);
  page.on('dialog', onDialog);
  // The matching afterEach hook reads these test-local arrays.
  monitoring.set(page, { writes, networkFailures, unclassifiedCancellations, apiStatuses, apiRequests, consoleErrors,
    unexpectedDialogs, navigationCancellations, onRequest, onResponse, onFailure, onConsole, onDialog });
});

type Monitoring = {
  writes: string[]; networkFailures: string[]; unclassifiedCancellations: string[]; apiStatuses: string[];
  apiRequests: string[]; consoleErrors: string[]; unexpectedDialogs: string[]; navigationCancellations: string[];
  onRequest: (request: Request) => void;
  onResponse: (response: Response) => void;
  onFailure: (request: Request) => void;
  onConsole: (message: import('@playwright/test').ConsoleMessage) => void;
  onDialog: (dialog: Dialog) => void;
};
const monitoring = new WeakMap<Page, Monitoring>();

test.afterEach(async ({ page }) => {
  const monitor = monitoring.get(page);
  try {
    if (!monitor) return;
    page.off('request', monitor.onRequest);
    page.off('response', monitor.onResponse);
    page.off('requestfailed', monitor.onFailure);
    page.off('console', monitor.onConsole);
    page.off('dialog', monitor.onDialog);
    if (monitor.navigationCancellations.length)
      test.info().annotations.push({ type: 'navigation prefetch cancellation',
        description: `count=${monitor.navigationCancellations.length}` });
    if (monitor.unclassifiedCancellations.length)
      test.info().annotations.push({ type: 'unclassified cancellation',
        description: `count=${monitor.unclassifiedCancellations.length}; investigation required` });
    expect(monitor.writes, 'No attendee or other non-read requests attempted').toEqual([]);
    expect(monitor.unexpectedDialogs, 'No unexpected browser dialogs').toEqual([]);
    expect(monitor.apiRequests.every(item => /^(GET|HEAD|OPTIONS) /.test(item)),
      'Only browser API reads were requested').toBe(true);
    expect(monitor.consoleErrors, 'No browser console errors').toEqual([]);
    expect(monitor.networkFailures, 'No unexpected failed requests').toEqual([]);
    expect(monitor.unclassifiedCancellations, 'Unclassified cancellations require investigation').toEqual([]);
    expect(monitor.apiStatuses.every(item => / (2\d\d|3\d\d)$/.test(item)),
      `Successful browser API responses: ${monitor.apiStatuses.join(', ')}`).toBe(true);
  } finally {
    // Playwright creates a failure-only accessibility snapshot even with traces off.
    // Closing the data-bearing page first prevents attendee rows entering that artifact.
    if (!page.isClosed()) await page.close();
  }
});

test('CDB-ATT-01 unauthenticated Attendees access redirects to login', async ({ browser }) => {
  const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  let blockedWrites = 0;
  await context.route('**/*', route => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())) return route.continue();
    blockedWrites++;
    return route.abort('blockedbyclient');
  });
  try {
    const page = await context.newPage();
    const session = page.waitForResponse(response => {
      const url = new URL(response.url());
      return url.origin === origin && url.pathname === '/api/session' &&
        response.request().method() === 'GET';
    });
    await page.goto(`${origin}/contacts`);
    expect((await session).status(), 'Anonymous session GET status').toBe(200);
    await expectURL(page, '/login');
    await expectVisible(page.getByRole('button', { name: 'Log in', exact: true }));
    expect(blockedWrites, 'No unauthenticated write attempted').toBe(0);
  } finally {
    await context.close();
  }
});

test('CDB-ATT-02 list structure and complete displayed data', async ({ page }) => {
  await test.step('Read and validate the authorized contacts baseline', async () => {
    const contacts = await openContacts(page);
    await test.step('Check accessible columns and source multiset', async () => {
      for (const column of columns)
        await expectVisible(page.getByRole('columnheader', { name: column, exact: true }));
      await expectVisible(page.getByRole('textbox', { name: 'Search attendees' }));
      await expectVisible(page.getByRole('combobox', { name: 'Filter by tradeshow' }));
      if (contacts.length) {
        const displayed = await collectAllRows(page, contacts.length);
        expectSameRows(displayed.rows, contacts.map(apiRowKey));
        test.info().annotations.push({ type: 'sanitized table comparison',
          description: `records=${contacts.length}; pages=${displayed.totalPages}; observedPageSize=${displayed.pageSize}; multiset=matched` });
      }
    });
  });
});

const searchSources = ['first_name', 'last_name', 'full_name', 'email', 'company',
  'city', 'state', 'country', 'tradeshow'] as const;
for (const source of searchSources) {
  test(`CDB-ATT-04 ${source === 'country' ? 'generated two-letter country-format' : `source-derived ${source}`} search input and Clear`, async ({ page }) => {
    const contacts = await openContacts(page);
    const terms = contacts.flatMap(contact => {
      if (source === 'full_name') return [`${contact.first_name} ${contact.last_name}`.trim()];
      if (source === 'tradeshow') return contact.tradeshows;
      return [contact[source]];
    });
    const query = source === 'country' ? generatedCountryCode() :
      terms.find(term => term.trim().length >= 3);
    test.skip(!query, `Blocked: no source record with a usable ${source} value`);
    const input = page.getByRole('textbox', { name: 'Search attendees' });
    await input.fill(query!);
    expect((await input.inputValue()) === query, 'Input retains the source-derived value').toBe(true);
    await expectVisible(page.getByRole('button', { name: 'Clear search' }));
    await page.getByRole('button', { name: 'Clear search' }).click();
    await expectValue(input, '');
    test.info().annotations.push({ type: 'blocked matching rules',
      description: `${source}: matching and all-page expected results require confirmation` });
  });
}

for (const [label, query] of [
  ['empty', ''],
  ['whitespace-only', '   '],
  ['surrounding spaces', '  Qa  '],
  ['repeated internal spaces', 'Qa   Search'],
  ['punctuation', 'Qa.-1'],
  ['Unicode', 'Ña🚀'],
] as const) {
  test(`CDB-ATT-06 ${label} search input remains responsive`, async ({ page }) => {
    await openContacts(page);
    const input = page.getByRole('textbox', { name: 'Search attendees' });
    await input.fill(query);
    expect((await input.inputValue()) === query, 'Input retains generated value').toBe(true);
    await input.fill('');
    await expectValue(input, '');
    test.info().annotations.push({ type: 'blocked normalization rules',
      description: `${label}: full-result expectation requires approved whitespace rules` });
  });
}

for (const length of [256, 512, 1024]) {
  test(`CDB-ATT-06 search retains a generated ${length}-character input`, async ({ page }) => {
    await openContacts(page);
    const input = page.getByRole('textbox', { name: 'Search attendees' });
    const query = 'q'.repeat(length);
    await input.fill(query);
    await expectValue(input, query);
    test.info().annotations.push({ type: 'sanitized boundary input',
      description: `generatedLength=${length}; retainedLength=${(await input.inputValue()).length}; no maximum inferred` });
    await input.fill('');
    await expectValue(input, '');
  });
}

test('CDB-ATT-07 enabled Tradeshow options and selected URL value', async ({ page }) => {
  await openContacts(page);
  const select = page.getByRole('combobox', { name: 'Filter by tradeshow' });
  const options = await select.locator('option').evaluateAll(elements => elements
    .filter(option => !(option as HTMLOptionElement).disabled)
    .map(option => ({ value: (option as HTMLOptionElement).value,
      selected: (option as HTMLOptionElement).selected })));
  expect(options.length, 'At least the default option is enabled').toBeGreaterThan(0);
  expect(options.filter(option => option.selected).length, 'One selected option').toBe(1);
  const defaultValue = options.find(option => option.selected)!.value;
  for (const option of options.filter(item => item.value !== defaultValue)) {
    await select.selectOption(option.value);
    await expect.poll(() => select.inputValue().then(value => value === option.value)).toBe(true);
    await expect.poll(() => new URL(page.url()).searchParams.get('tradeshow') === option.value).toBe(true);
  }
  await select.selectOption(defaultValue);
  await expect.poll(() => select.inputValue().then(value => value === defaultValue)).toBe(true);
  test.info().annotations.push({ type: 'sanitized filter metadata',
    description: `enabledOptions=${options.length}; nondefaultChecked=${options.length - 1}; canonical backend mapping unconfirmed` });
});

test('CDB-ATT-08 First name sort indicator cycles without losing rows', async ({ page }) => {
  const contacts = await openContacts(page);
  test.skip(!contacts.length, 'Blocked: sorting requires at least one source record');
  const header = page.getByRole('columnheader', { name: 'First name' });
  const button = header.getByRole('button', { name: 'First name' });
  await expectAttribute(header, 'aria-sort', 'none');
  await button.click();
  await expectAttribute(header, 'aria-sort', 'ascending');
  const sorted = await collectAllRows(page, contacts.length);
  expectSameRows(sorted.rows, contacts.map(apiRowKey));
  if (sorted.totalPages > 1) {
    await page.getByRole('button', { name: 'Page 1', exact: true }).click();
    await waitForPage(page, 1, contacts.length, sorted.pageSize);
  }
  await button.click();
  await expectAttribute(header, 'aria-sort', 'none');
  await button.click();
  await expectAttribute(header, 'aria-sort', 'ascending');
  await button.click();
  await expectAttribute(header, 'aria-sort', 'none');
  test.info().annotations.push({ type: 'blocked comparison rules',
    description: 'Exact ascending comparison, tie handling, and restored sequence require confirmation' });
});

test('CDB-ATT-09 pagination boundaries and source multiset', async ({ page }) => {
  const contacts = await openContacts(page);
  test.skip(!contacts.length, 'Blocked: pagination needs source records');
  const displayed = await collectAllRows(page, contacts.length);
  expectSameRows(displayed.rows, contacts.map(apiRowKey));
  expect(displayed.uiPages, 'Independent UI page count').toBe(displayed.totalPages);
  if (displayed.totalPages > 1) {
    await expectDisabled(page.getByRole('button', { name: 'Previous page' }), false);
    await page.getByRole('button', { name: 'Previous page' }).click();
    await waitForPage(page, displayed.totalPages - 1, contacts.length, displayed.pageSize);
    await waitForSameRows(page, displayed.pageRows[displayed.totalPages - 2]);
    await page.getByRole('button', { name: `Page ${displayed.totalPages}`, exact: true }).click();
    await waitForPage(page, displayed.totalPages, contacts.length, displayed.pageSize);
    await waitForSameRows(page, displayed.pageRows[displayed.totalPages - 1]);
    await page.getByRole('button', { name: 'Page 1', exact: true }).click();
    await waitForPage(page, 1, contacts.length, displayed.pageSize);
    await waitForSameRows(page, displayed.pageRows[0]);
    await expectDisabled(page.getByRole('button', { name: 'Previous page' }), true);
  }
  test.info().annotations.push({ type: 'sanitized pagination result',
    description: `records=${contacts.length}; observedPageSize=${displayed.pageSize}; uiPages=${displayed.uiPages}; pages=${displayed.totalPages}; multiset=matched` });
});

test('CDB-ATT-11 Add form native constraints and Cancel', async ({ page }) => {
  const before = await openContacts(page);
  await page.getByRole('button', { name: 'Add attendee', exact: true }).click();
  const form = page.locator('form').filter({ has: page.locator('input[name="first_name"]') });
  await expectVisible(form);
  for (const [name, type, required, maxLength, pattern] of [
    ['first_name', 'text', true, 100, '.*\\S.*'],
    ['last_name', 'text', false, 100, ''],
    ['email', 'email', true, 150, ''],
    ['city', 'text', false, 100, ''],
    ['state', 'text', false, 100, ''],
    ['country', 'text', false, 2, '[A-Za-z]{2}'],
  ] as const) {
    const field = form.locator(`input[name="${name}"]`);
    await expectAttribute(field, 'type', type);
    expect(await field.evaluate((element: HTMLInputElement) => element.required)).toBe(required);
    expect(await field.evaluate((element: HTMLInputElement) => element.maxLength)).toBe(maxLength);
    expect(await field.evaluate((element: HTMLInputElement) => element.pattern)).toBe(pattern);
  }
  const firstName = form.locator('input[name="first_name"]');
  const email = form.locator('input[name="email"]');
  expect(await firstName.evaluate((field: HTMLInputElement) => field.validity.valueMissing)).toBe(true);
  expect(await email.evaluate((field: HTMLInputElement) => field.validity.valueMissing)).toBe(true);
  await firstName.fill('   ');
  expect(await firstName.evaluate((field: HTMLInputElement) => field.validity.patternMismatch)).toBe(true);
  await email.fill('invalid-email');
  expect(await email.evaluate((field: HTMLInputElement) => field.validity.typeMismatch)).toBe(true);
  const country = form.locator('input[name="country"]');
  const countryCode = generatedCountryCode();
  await country.pressSequentially(countryCode);
  await expectValue(country, countryCode);
  expect(await country.evaluate((field: HTMLInputElement) => field.validity.patternMismatch)).toBe(false);
  await country.fill('');
  await country.pressSequentially(`${countryCode}X`);
  await expectValue(country, countryCode);
  expect(await country.evaluate((field: HTMLInputElement) => field.validity.tooLong)).toBe(false);
  await form.getByRole('button', { name: 'Cancel' }).click();
  await expect.poll(() => form.count()).toBe(0);
  await expectURL(page, '/contacts');
  const after = await readContacts(page);
  const ordered = (contacts: Contact[]) => JSON.stringify([...contacts].sort((a, b) => a.id.localeCompare(b.id)));
  expect(after.length, 'Record count unchanged after Cancel').toBe(before.length);
  expect(ordered(after) === ordered(before), 'Existing contacts unchanged after Cancel').toBe(true);
});

async function showImport(page: Page) {
  await page.getByRole('button', { name: 'Add attendee', exact: true }).click();
  const dialog = page.locator('dialog[open]');
  await expectVisible(dialog.getByRole('button', { name: 'Upload Excel or CSV' }));
  await dialog.getByRole('button', { name: 'Upload Excel or CSV' }).click();
  await expectVisible(dialog.getByRole('heading', { name: 'Import attendees' }));
  await expectURL(page, '/contacts');
  return dialog;
}

test('CDB-ATT-15-01 import view opens and returns to manual entry', async ({ page }) => {
  await test.step('Open import without selecting a file', async () => {
    await openContacts(page);
    const dialog = await showImport(page);
    const files = dialog.locator('input[type="file"]');
    await expect.poll(() => files.count()).toBe(1);
    expect(await files.getAttribute('accept'), 'Declared supported file extensions').toBe('.xlsx,.csv');
    expect(await files.evaluate((input: HTMLInputElement) => input.multiple), 'Single file selection').toBe(false);
    await expectVisible(dialog.getByRole('link', { name: 'Excel template' }));
    await dialog.getByRole('button', { name: 'Back to manual entry' }).click();
    await expectVisible(dialog.locator('input[name="first_name"]'));
    await dialog.getByRole('button', { name: 'Close dialog' }).click();
    await expect.poll(() => page.locator('dialog[open]').count()).toBe(0);
  });
});

test('CDB-ATT-15-02 Excel template has the observed read API contract', async ({ page }) => {
  await openContacts(page);
  const dialog = await showImport(page);
  const href = await dialog.getByRole('link', { name: 'Excel template' }).getAttribute('href');
  expect(href && new URL(href, origin).pathname === templatePath, 'Observed template path').toBe(true);
  const response = await page.context().request.get(`${origin}${templatePath}`);
  expect(response.status(), 'Actual template GET status').toBe(200);
  expect(response.headers()['content-type'], 'Excel workbook MIME type')
    .toContain('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  expect(/\.xlsx(?:\b|[";])/i.test(response.headers()['content-disposition'] || ''),
    'Workbook disposition extension').toBe(true);
  const workbookBytes = (await response.body()).length;
  expect(workbookBytes, 'Nonempty template body').toBeGreaterThan(0);
  test.info().annotations.push({ type: 'sanitized actual API evidence',
    description: `GET ${templatePath} HTTP 200; workbook bytes=${workbookBytes}` });
});

test('CDB-ATT-15-03 unsupported file extension shows read-only validation', async ({ page }) => {
  await openContacts(page);
  const dialog = await showImport(page);
  await dialog.locator('input[type="file"]').setInputFiles({
    name: 'qa-unsupported.txt', mimeType: 'text/plain', buffer: Buffer.from('synthetic invalid file'),
  });
  expect(monitoring.get(page)?.writes.length, 'Stop if file selection attempts a non-read request').toBe(0);
  await expectVisible(dialog.getByText('Choose an Excel .xlsx or .csv file.'));
  await expectVisible(dialog.getByRole('button', { name: 'Try preview again' }));
  test.info().annotations.push({ type: 'input method',
    description: 'Programmatic unsupported-file selection; operating-system picker behavior not asserted' });
});

test('CDB-ATT-15-09 leaving import before commit preserves the contacts dataset', async ({ page }) => {
  const before = await openContacts(page);
  const dialog = await showImport(page);
  await dialog.getByRole('button', { name: 'Back to manual entry' }).click();
  await dialog.getByRole('button', { name: 'Close dialog' }).click();
  await expect.poll(() => page.locator('dialog[open]').count()).toBe(0);
  const after = await readContacts(page);
  expect(after.length, 'Contact count unchanged').toBe(before.length);
  expect(multisetMismatchCounts(after.map(canonicalRecord), before.map(canonicalRecord)),
    'Existing records unchanged independent of JSON property order')
    .toEqual({ missing: 0, unexpected: 0 });
  test.info().annotations.push({ type: 'sanitized dataset comparison',
    description: `before=${before.length}; after=${after.length}; missing=0; unexpected=0` });
});
