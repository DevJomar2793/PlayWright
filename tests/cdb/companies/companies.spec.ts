import { expect, test, type Locator, type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { multisetMismatchCounts } from '../attendees/private-comparison';

const origin = 'https://cdb.dev.ckt.ph';
const cards = (page: Page) => page.locator('article[class*="companies_card"]');

type Company = { id: string; name: string; attendees: number; logo_filename: string | null; logo_url: string | null };

async function readCompanies(page: Page): Promise<Company[]> {
  const response = await page.context().request.get(`${origin}/api/companies`);
  expect(response.status(), 'Direct companies GET status').toBe(200);
  const body: unknown = await response.json();
  expect(body !== null && typeof body === 'object' && !Array.isArray(body), 'Companies response object').toBe(true);
  const data = body as Record<string, unknown>;
  for (const key of ['attendees', 'companies', 'source', 'total', 'unassigned'])
    expect(Object.hasOwn(data, key), `Companies response has ${key}`).toBe(true);
  expect(Array.isArray(data.companies), 'Companies array').toBe(true);
  expect(Number.isInteger(data.total), 'Integer company total').toBe(true);
  const companies = data.companies as Company[];
  expect(data.total, 'Total matches companies array').toBe(companies.length);
  expect(companies.every(c => typeof c.id === 'string' && c.id.length > 0), 'Nonempty company IDs').toBe(true);
  expect(new Set(companies.map(c => c.id)).size, 'Unique company IDs').toBe(companies.length);
  expect(companies.every(c => typeof c.name === 'string' && Number.isInteger(c.attendees)), 'Company field types').toBe(true);
  test.info().annotations.push({ type: 'sanitized actual API', description: `GET /api/companies HTTP 200; companies=${companies.length}` });
  return companies;
}

async function openCompanies(page: Page) {
  const pending = page.waitForResponse(r => {
    const url = new URL(r.url());
    return url.origin === origin && url.pathname === '/api/companies' && r.request().method() === 'GET';
  });
  await page.goto('/companies');
  expect((await pending).status(), 'Browser companies GET status').toBe(200);
  await expect.poll(() => page.getByRole('button', { name: 'Add company' }).isEnabled()).toBe(true);
  test.info().annotations.push({ type: 'sanitized browser API', description: 'Browser GET /api/companies HTTP 200' });
}

function cardKey(name: string, count: number) { return JSON.stringify([name.trim(), count]); }

async function visibleCardKeys(page: Page): Promise<string[]> {
  return safeRead('Read displayed company cards', () => cards(page).evaluateAll(elements => elements.map(card => JSON.stringify([
    card.querySelector('h3')?.textContent?.trim() || '',
    Number(card.querySelector('strong')?.textContent?.trim()),
  ]))));
}

// Read the footer and cards in one DOM snapshot. The range is separate from
// card content, so identical cards on adjacent pages are valid.
async function paginationState(page: Page) {
  return page.evaluate(() => {
    const summary = document.querySelector('[class*="companies_footer"] > span')?.textContent?.trim() || '';
    const range = summary.match(/^Showing (\d+)[–-](\d+) of (\d+) companies$/);
    return {
      current: Number(document.querySelector('button[aria-current="page"]')?.textContent?.trim()),
      start: range ? Number(range[1]) : 0,
      end: range ? Number(range[2]) : 0,
      total: range ? Number(range[3]) : 0,
      cards: document.querySelectorAll('article[class*="companies_card"]').length,
      numbered: document.querySelectorAll('button[aria-label^="Page "]').length,
      empty: summary === '0 companies',
      previousDisabled: document.querySelector<HTMLButtonElement>('button[aria-label="Previous page"]')?.disabled ?? null,
      nextDisabled: document.querySelector<HTMLButtonElement>('button[aria-label="Next page"]')?.disabled ?? null,
    };
  });
}

async function waitForCompanyPage(page: Page, index: number, total: number, pageSize: number) {
  const start = (index - 1) * pageSize + 1;
  const end = Math.min(index * pageSize, total);
  await expect.poll(async () => {
    const state = await paginationState(page);
    return state.current === index && state.start === start && state.end === end &&
      state.total === total && state.cards === end - start + 1;
  }, { message: `Company page ${index} range and card count` }).toBe(true);
}

async function waitForCardMultiset(page: Page, expected: string[], label: string) {
  await expect.poll(async () => {
    const mismatch = multisetMismatchCounts(await visibleCardKeys(page), expected);
    return mismatch.missing === 0 && mismatch.unexpected === 0;
  }, { message: `${label}: sanitized card comparison` }).toBe(true);
}

// Playwright click call logs may contain accessible company or logo names.
// Preserve the failure while reporting only a fixed, non-sensitive action label.
async function safeClick(locator: Locator, label: string) {
  try {
    await locator.click();
  } catch (error) {
    throw new Error(`${label} failed (${error instanceof Error ? error.name : 'unknown error'})`);
  }
}

async function safeRead<T>(label: string, action: () => Promise<T>): Promise<T> {
  try {
    return await action();
  } catch (error) {
    throw new Error(`${label} failed (${error instanceof Error ? error.name : 'unknown error'})`);
  }
}

async function safeFill(locator: Locator, value: string, label: string) {
  try {
    await locator.fill(value);
  } catch (error) {
    throw new Error(`${label} failed (${error instanceof Error ? error.name : 'unknown error'})`);
  }
}

function companySearchTerm(query: string) {
  // Confirmed double-space behavior: one doubled internal ASCII space matches
  // the same gap with a single space. Other internal whitespace stays literal.
  return query.trim().replace(/(?<=\S) {2}(?=\S)/g, ' ').toLowerCase();
}

function matchingCompanies(companies: Company[], query: string) {
  const term = companySearchTerm(query);
  return companies.filter(company => company.name.toLowerCase().includes(term));
}

function searchFixture(companies: Company[], kind: 'exact' | 'partial' | 'padded') {
  const eligible = companies.filter(company => /^[\x20-\x7E]+$/.test(company.name) && company.name.trim().length > 2);
  if (kind !== 'partial') {
    const name = eligible[0]?.name;
    return name ? (kind === 'padded' ? ` ${name} ` : name) : null;
  }
  const candidates = new Set<string>();
  for (const company of eligible) {
    const name = company.name.toLowerCase();
    for (let length = 2; length <= Math.min(5, name.length - 1); length++)
      for (let index = 0; index + length <= name.length; index++) {
        const term = name.slice(index, index + length);
        if (/^[a-z0-9]+$/.test(term)) candidates.add(term);
      }
  }
  return [...candidates].sort((a, b) =>
    matchingCompanies(companies, b).length - matchingCompanies(companies, a).length || a.localeCompare(b))[0] || null;
}

async function waitForSearchPage(page: Page, query: string, index: number, total: number, pageSize: number) {
  const term = companySearchTerm(query);
  const start = (index - 1) * pageSize + 1;
  const end = Math.min(index * pageSize, total);
  await expect.poll(async () => page.evaluate(({ term, index, total, start, end }) => {
    const summary = document.querySelector('[class*="companies_footer"] > span')?.textContent?.trim() || '';
    const match = summary.match(/^Showing (\d+)[–-](\d+) of (\d+) companies$/);
    const visible = [...document.querySelectorAll('article[class*="companies_card"]')];
    const contentMatches = visible.every(card =>
      (card.querySelector('h3')?.textContent || '').toLowerCase().includes(term));
    if (total === 0) return summary === '0 companies' && visible.length === 0;
    return Number(document.querySelector('button[aria-current="page"]')?.textContent?.trim()) === index &&
      Number(match?.[1]) === start && Number(match?.[2]) === end && Number(match?.[3]) === total &&
      visible.length === end - start + 1 && contentMatches;
  }, { term, index, total, start, end }), { message: `Search page ${index} range, count, and matching cards` }).toBe(true);
}

async function collectSearchResults(page: Page, query: string, expected: Company[], pageSize: number) {
  const totalPages = Math.max(1, Math.ceil(expected.length / pageSize));
  const actual: string[] = [];
  for (let index = 1; index <= totalPages; index++) {
    await waitForSearchPage(page, query, index, expected.length, pageSize);
    actual.push(...await visibleCardKeys(page));
    if (index < totalPages)
      await safeClick(page.getByRole('button', { name: 'Next' }), 'Next company search page');
  }
  const mismatch = multisetMismatchCounts(actual, expected.map(company => cardKey(company.name, company.attendees)));
  expect(mismatch.missing, 'Missing company search results').toBe(0);
  expect(mismatch.unexpected, 'Unexpected company search results').toBe(0);
  return { pages: totalPages, count: actual.length };
}

async function fullDirectoryPageSize(page: Page, total: number) {
  await expect.poll(async () => {
    const state = await paginationState(page);
    return state.current === 1 && state.start === 1 && state.total === total &&
      state.end > 0 && state.cards === state.end;
  }, { message: 'Full company directory first page ready' }).toBe(true);
  return (await paginationState(page)).end;
}

function restorationSearchFixtures(companies: Company[], pageSize: number) {
  const terms = new Set<string>();
  for (const company of companies) {
    const name = company.name.toLowerCase();
    for (let length = 1; length <= 3; length++)
      for (let index = 0; index + length <= name.length; index++) {
        const term = name.slice(index, index + length);
        if (/^[a-z0-9]+$/.test(term)) terms.add(term);
      }
  }
  const candidates = [...terms].map(query => ({ query, records: matchingCompanies(companies, query) }))
    .filter(fixture => fixture.records.length > pageSize)
    .sort((a, b) => a.records.length - b.records.length || b.query.length - a.query.length || a.query.localeCompare(b.query));
  const single = companies.filter(company => /^[\x20-\x7E]+$/.test(company.name) && !company.name.includes('  '))
    .map(company => ({ query: company.name, records: matchingCompanies(companies, company.name) }))
    .find(fixture => fixture.records.length > 0 && fixture.records.length <= pageSize);
  const noMatch = `qa_no_match_${randomUUID()}`;
  expect(matchingCompanies(companies, noMatch).length, 'Generated company no-match query is unique').toBe(0);
  return { multiple: candidates[0] ?? null, single: single ?? null, noMatch };
}

async function waitForSettledSearchTotal(page: Page, records: Company[], pageSize: number, label: string) {
  const total = records.length;
  await expect.poll(async () => {
    const state = await paginationState(page);
    if (total === 0) return state.empty && state.cards === 0 && state.numbered === 0;
    const pages = Math.ceil(total / pageSize);
    if (state.total !== total || state.current < 1 || state.current > pages) return false;
    const start = (state.current - 1) * pageSize + 1;
    const end = Math.min(state.current * pageSize, total);
    if (state.start !== start || state.end !== end || state.cards !== end - start + 1) return false;
    const expected = records.slice(start - 1, end).map(company => cardKey(company.name, company.attendees));
    const mismatch = multisetMismatchCounts(await visibleCardKeys(page), expected);
    return mismatch.missing === 0 && mismatch.unexpected === 0;
  }, { message: `${label} filtered total and cards settle` }).toBe(true);
}

async function verifyBoundarySearch(page: Page, label: string, queryFrom: (companies: Company[]) => string | null) {
  const companies = await readCompanies(page);
  await openCompanies(page);
  const pageSize = await fullDirectoryPageSize(page, companies.length);
  const query = queryFrom(companies);
  test.skip(query === null, `Blocked: no authorized company fixture for ${label}`);
  const input = page.getByRole('textbox', { name: 'Search companies' });
  const apiMethods: string[] = [], apiStatuses: number[] = [], apiFailures: string[] = [], consoleErrors: string[] = [];
  const onRequest = (request: import('@playwright/test').Request) => {
    const url = new URL(request.url());
    if (url.origin === origin && url.pathname === '/api/companies') apiMethods.push(request.method());
  };
  const onResponse = (response: import('@playwright/test').Response) => {
    const url = new URL(response.url());
    if (url.origin === origin && url.pathname === '/api/companies') apiStatuses.push(response.status());
  };
  const onFailure = (request: import('@playwright/test').Request) => {
    const url = new URL(request.url());
    if (url.origin === origin && url.pathname.startsWith('/api/'))
      apiFailures.push(`${request.method()} ${url.pathname}`);
  };
  const onConsole = (message: import('@playwright/test').ConsoleMessage) => {
    if (message.type() !== 'error') return;
    const location = message.location();
    let source = 'unknown';
    try { source = new URL(location.url).origin === origin ? 'CDB application' : 'external'; }
    catch { /* no source URL */ }
    consoleErrors.push(`${source}:${location.lineNumber}:${location.columnNumber}`);
  };
  page.on('request', onRequest);
  page.on('response', onResponse);
  page.on('requestfailed', onFailure);
  page.on('console', onConsole);
  try {
    await safeFill(input, query!, `Fill ${label} company search`);
    expect((await safeRead('Read company search input', () => input.inputValue())).length,
      `${label} query length retained`).toBe(query!.length);
    const expected = matchingCompanies(companies, query!);
    let result: { pages: number; count: number };
    try {
      result = await collectSearchResults(page, query!, expected, pageSize);
    } catch (error) {
      const state = await paginationState(page);
      if (state.total !== expected.length)
        throw new Error(`${label} search result count differs from the approved rule: expected=${expected.length}; displayed=${state.total}; visibleCards=${state.cards}; cause=${error instanceof Error ? error.name : 'unknown'}`);
      throw error;
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `${label} page has no horizontal overflow`).toBe(true);
    expect(apiMethods.every(method => method === 'GET'), `${label} Companies API requests are reads`).toBe(true);
    expect(apiStatuses.every(status => status === 200), `${label} Companies API responses succeeded`).toBe(true);
    expect(apiFailures.length, `${label} required API request failures`).toBe(0);
    expect(consoleErrors.length, `${label} console errors; sources=${consoleErrors.join(',')}`).toBe(0);
    test.info().annotations.push({ type: 'sanitized boundary search',
      description: `${label}; queryLength=${query!.length}; expected=${expected.length}; displayed=${result.count}; pages=${result.pages}; browser=${test.info().project.name}` });
  } finally {
    page.off('request', onRequest);
    page.off('response', onResponse);
    page.off('requestfailed', onFailure);
    page.off('console', onConsole);
  }
}

test.beforeEach(async ({ page }) => {
  if (!process.env.CDB_BASE_URL || new URL(process.env.CDB_BASE_URL).origin !== origin)
    throw new Error('Blocked: Companies checks require the approved CDB Staging origin');
  let blockedWrites = 0;
  await page.context().route('**/*', route => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())) return route.continue();
    blockedWrites++;
    return route.abort('blockedbyclient');
  });
  (page as Page & { blockedWrites?: () => number }).blockedWrites = () => blockedWrites;
});

test.afterEach(async ({ page }) => {
  const count = (page as Page & { blockedWrites?: () => number }).blockedWrites?.() || 0;
  expect(count, 'No non-read request attempted').toBe(0);
});

test('CDB-COM-01 directory loads with the actual Companies API', async ({ page }) => {
  await test.step('Read and validate actual API data', async () => {
    await readCompanies(page);
  });
  await test.step('Load directory and verify ready controls', async () => {
    await openCompanies(page);
    await expect.poll(() => page.getByRole('heading', { name: 'Companies', exact: true }).isVisible()).toBe(true);
    await expect.poll(() => page.getByRole('textbox', { name: 'Search companies' }).isVisible()).toBe(true);
  });
});

test('CDB-COM-02 pagination cards reconcile with the actual Companies API', async ({ page }) => {
  const companies = await readCompanies(page);
  await openCompanies(page);
  const expected = companies.map(c => cardKey(c.name, c.attendees));
  await expect.poll(async () => {
    const state = await paginationState(page);
    return state.current === 1 && state.start === 1 && state.total === companies.length &&
      state.end > 0 && state.cards === state.end;
  }, { message: 'First company page range and cards are ready' }).toBe(true);
  const firstState = await paginationState(page);
  const pageSize = firstState.end;
  if (companies.length >= 9) expect(pageSize, 'Approved full company page size').toBe(9);
  const pageOne = await visibleCardKeys(page);
  expect(pageOne.length, 'First page card count matches footer range').toBe(pageSize);
  const expectedPages = Math.ceil(companies.length / pageSize);
  expect(firstState.numbered, 'Numbered pages match API total and observed page size').toBe(expectedPages);
  const all: string[] = [];
  const pageKeys: string[][] = [];
  for (let index = 1; index <= expectedPages; index++) {
    await test.step(`Inspect company page ${index}`, async () => {
      await waitForCompanyPage(page, index, companies.length, pageSize);
      expect(await page.getByRole('button', { name: 'Previous' }).isDisabled(), 'Previous boundary state').toBe(index === 1);
      expect(await page.getByRole('button', { name: 'Next' }).isDisabled(), 'Next boundary state').toBe(index === expectedPages);
      const keys = await visibleCardKeys(page);
      pageKeys.push(keys);
      all.push(...keys);
      if (index < expectedPages) await safeClick(page.getByRole('button', { name: 'Next' }), 'Next company page');
    });
  }
  expect(await page.getByRole('button', { name: /^Page \d+$/ }).count(), 'Numbered page count').toBe(expectedPages);
  const mismatch = multisetMismatchCounts(all, expected);
  expect(mismatch.missing, 'Missing displayed company cards').toBe(0);
  expect(mismatch.unexpected, 'Unexpected displayed company cards').toBe(0);
  expect(all.every((key, index) => key === expected[index]), 'Company cards follow API order').toBe(true);
  if (expectedPages > 1) {
    await safeClick(page.getByRole('button', { name: 'Previous' }), 'Previous company page');
    await waitForCompanyPage(page, expectedPages - 1, companies.length, pageSize);
    await waitForCardMultiset(page, pageKeys[expectedPages - 2], 'Previous page');
    await safeClick(page.getByRole('button', { name: 'Page 1' }), 'Numbered company page 1');
    await waitForCompanyPage(page, 1, companies.length, pageSize);
    await waitForCardMultiset(page, pageOne, 'Numbered page 1');
    await safeClick(page.getByRole('button', { name: `Page ${expectedPages}` }), 'Numbered final company page');
    await waitForCompanyPage(page, expectedPages, companies.length, pageSize);
    await waitForCardMultiset(page, pageKeys[expectedPages - 1], 'Numbered final page');
  }
  test.info().annotations.push({ type: 'sanitized comparison', description: `pages=${expectedPages}; rows=${all.length}; missing=${mismatch.missing}; unexpected=${mismatch.unexpected}` });
});

for (const kind of ['exact', 'partial', 'padded'] as const) {
  test(`CDB-COM-03 ${kind} company-name search matches the actual API`, async ({ page }) => {
    const companies = await readCompanies(page);
    await openCompanies(page);
    const pageSize = await fullDirectoryPageSize(page, companies.length);
    const query = searchFixture(companies, kind);
    test.skip(!query, `Blocked: no authorized ASCII company-name fixture for ${kind} search`);
    const input = page.getByRole('textbox', { name: 'Search companies' });
    const requests: string[] = [], responses: number[] = [];
    const onRequest = (request: import('@playwright/test').Request) => {
      const url = new URL(request.url());
      if (url.origin === origin && url.pathname === '/api/companies') requests.push(request.method());
    };
    const onResponse = (response: import('@playwright/test').Response) => {
      const url = new URL(response.url());
      if (url.origin === origin && url.pathname === '/api/companies') responses.push(response.status());
    };
    page.on('request', onRequest);
    page.on('response', onResponse);
    try {
      await test.step(`Apply ${kind} query and compare all result pages`, async () => {
        await safeFill(input, query!, `Fill ${kind} company search`);
        expect((await safeRead('Read company search input', () => input.inputValue())) === query,
          'Search input retains generated query').toBe(true);
        const expected = matchingCompanies(companies, query!);
        expect(expected.length > 0, 'Generated search fixture has API matches').toBe(true);
        const result = await collectSearchResults(page, query!, expected, pageSize);
        test.info().annotations.push({ type: 'sanitized search comparison',
          description: `${kind}; expected=${expected.length}; displayed=${result.count}; pages=${result.pages}` });
      });
      await test.step('Clear search and restore the complete directory', async () => {
        if ((await paginationState(page)).current !== 1)
          await safeClick(page.getByRole('button', { name: 'Page 1' }), 'Return to first company search page');
        await safeFill(input, '', 'Clear company search');
        await collectSearchResults(page, '', companies, pageSize);
      });
      expect(requests.every(method => method === 'GET'), 'Only Companies API reads during search').toBe(true);
      expect(responses.every(status => status === 200), 'Companies API responses during search succeeded').toBe(true);
    } finally {
      page.off('request', onRequest);
      page.off('response', onResponse);
    }
  });
}

test('CDB-COM-03 no-match company search shows an empty result and clears', async ({ page }) => {
  const companies = await readCompanies(page);
  await openCompanies(page);
  const pageSize = await fullDirectoryPageSize(page, companies.length);
  const query = `qa-no-match-${randomUUID()}`;
  expect(matchingCompanies(companies, query).length, 'Generated query has no API match').toBe(0);
  const input = page.getByRole('textbox', { name: 'Search companies' });
  const requests: string[] = [], responses: number[] = [];
  const onRequest = (request: import('@playwright/test').Request) => {
    const url = new URL(request.url());
    if (url.origin === origin && url.pathname === '/api/companies') requests.push(request.method());
  };
  const onResponse = (response: import('@playwright/test').Response) => {
    const url = new URL(response.url());
    if (url.origin === origin && url.pathname === '/api/companies') responses.push(response.status());
  };
  page.on('request', onRequest);
  page.on('response', onResponse);
  try {
    await safeFill(input, query, 'Fill no-match company search');
    await collectSearchResults(page, query, [], pageSize);
    await expect.poll(async () => (await page.getByText(/no companies/i).count()) > 0).toBe(true);
    await safeFill(input, '', 'Clear no-match company search');
    await collectSearchResults(page, '', companies, pageSize);
    expect(requests.every(method => method === 'GET'), 'Only Companies API reads during no-match search').toBe(true);
    expect(responses.every(status => status === 200), 'Companies API responses during no-match search succeeded').toBe(true);
  } finally {
    page.off('request', onRequest);
    page.off('response', onResponse);
  }
});

test('CDB-COM-05 search resets to Page 1 and clear restores the directory page', async ({ page }) => {
  const companies = await readCompanies(page);
  test.skip(companies.length === 0, 'Blocked: authorized Companies dataset has no directory page or search fixture');
  await openCompanies(page);
  const pageSize = 9;
  const observedFirstPageSize = await fullDirectoryPageSize(page, companies.length);
  expect(observedFirstPageSize, 'Approved Companies first-page size').toBe(Math.min(pageSize, companies.length));
  const fixtures = restorationSearchFixtures(companies, pageSize);
  const directoryPages = Math.ceil(companies.length / pageSize);
  if (directoryPages < 2)
    test.info().annotations.push({ type: 'blocked fixture', description: 'CDB-COM-05 Page 2+ restoration: current authorized directory has only one page' });
  else if (directoryPages < 3)
    test.info().annotations.push({ type: 'blocked fixture', description: 'CDB-COM-05 Page 3+ restoration: current authorized directory has fewer than three pages' });
  if (!fixtures.multiple)
    test.info().annotations.push({ type: 'blocked fixture', description: 'CDB-COM-05 multi-page search: no authorized API-derived query has more than nine matches' });
  if (!fixtures.single)
    test.info().annotations.push({ type: 'blocked fixture', description: 'CDB-COM-05 single-page search: no authorized API-derived query has one to nine matches' });
  const input = page.getByRole('textbox', { name: 'Search companies' });
  const apiMethods: string[] = [], apiStatuses: number[] = [], apiFailures: string[] = [], consoleErrors: string[] = [];
  const onRequest = (request: import('@playwright/test').Request) => {
    const url = new URL(request.url());
    if (url.origin === origin && url.pathname.startsWith('/api/')) apiMethods.push(request.method());
  };
  const onResponse = (response: import('@playwright/test').Response) => {
    const url = new URL(response.url());
    if (url.origin === origin && url.pathname.startsWith('/api/')) apiStatuses.push(response.status());
  };
  const onFailure = (request: import('@playwright/test').Request) => {
    const url = new URL(request.url());
    if (url.origin === origin && url.pathname.startsWith('/api/'))
      apiFailures.push(`${request.method()} ${url.pathname === '/api/companies' ? '/api/companies' : '/api/[other]'}`);
  };
  const onConsole = (message: import('@playwright/test').ConsoleMessage) => {
    if (message.type() !== 'error') return;
    const location = message.location();
    let source = 'unknown';
    try { source = new URL(location.url).origin === origin ? 'CDB application' : 'external'; }
    catch { /* no source URL */ }
    consoleErrors.push(`${source}:${location.lineNumber}:${location.columnNumber}`);
  };
  page.on('request', onRequest);
  page.on('response', onResponse);
  page.on('requestfailed', onFailure);
  page.on('console', onConsole);
  try {
    const compareSearchState = async (label: string, query: string, records: Company[], expectedPage: number) => {
      await waitForSettledSearchTotal(page, records, pageSize, label);
      const state = await paginationState(page);
      const actual = await visibleCardKeys(page);
      const displayedPage = Number.isFinite(state.current) ? state.current : 0;
      const expected = records.slice(Math.max(0, displayedPage - 1) * pageSize, displayedPage * pageSize)
        .map(company => cardKey(company.name, company.attendees));
      const mismatch = multisetMismatchCounts(actual, expected);
      const expectedStart = expectedPage === 0 ? 0 : (expectedPage - 1) * pageSize + 1;
      const expectedEnd = expectedPage === 0 ? 0 : Math.min(expectedPage * pageSize, records.length);
      const expectedPages = Math.ceil(records.length / pageSize);
      expect.soft(displayedPage, `${label}: expected active page`).toBe(expectedPage);
      expect.soft(state.total, `${label}: filtered total`).toBe(records.length);
      expect.soft(state.start, `${label}: displayed range start`).toBe(expectedStart);
      expect.soft(state.end, `${label}: displayed range end`).toBe(expectedEnd);
      expect.soft(state.cards, `${label}: displayed card count`).toBe(expectedPage === 0 ? 0 : expectedEnd - expectedStart + 1);
      expect.soft(state.numbered >= Math.min(expectedPages, 2),
        `${label}: numbered pagination controls for available result pages`).toBe(true);
      if (expectedPage === 0) {
        expect.soft(state.empty, `${label}: zero-result footer`).toBe(true);
        expect.soft(state.numbered, `${label}: no numbered controls for empty results`).toBe(0);
        expect.soft(state.previousDisabled, `${label}: Previous unavailable`).toBeNull();
        expect.soft(state.nextDisabled, `${label}: Next unavailable`).toBeNull();
      } else {
        expect.soft(state.previousDisabled, `${label}: Previous boundary`).toBe(expectedPage === 1);
        expect.soft(state.nextDisabled, `${label}: Next boundary`).toBe(expectedPage === expectedPages);
      }
      expect.soft(mismatch.missing, `${label}: no missing companies on the displayed page`).toBe(0);
      expect.soft(mismatch.unexpected, `${label}: no unexpected or duplicate companies on the displayed page`).toBe(0);
      expect.soft(actual.every((key, index) => key === expected[index]), `${label}: displayed page follows API order`).toBe(true);
      test.info().annotations.push({ type: 'sanitized CDB-COM-05 comparison',
        description: `${label}; expectedTotal=${records.length}; expectedPage=${expectedPage}; actualPage=${displayedPage}; range=${state.start}-${state.end}; missing=${mismatch.missing}; unexpected=${mismatch.unexpected}` });
      expect((await safeRead('Read company search input', () => input.inputValue())) === query,
        `${label}: generated query retained`).toBe(true);
    };
    const selectResultPage = async (target: number, total: number, label: string) => {
      const maxPages = Math.ceil(total / pageSize);
      for (let attempt = 0; attempt < maxPages; attempt++) {
        const current = (await paginationState(page)).current;
        if (current === target) return;
        expect(Number.isInteger(current) && current > 0 && current <= maxPages,
          `${label}: valid current page before navigation`).toBe(true);
        const numbered = page.getByRole('button', { name: `Page ${target}` });
        const direct = (await numbered.count()) > 0;
        if (direct)
          await safeClick(numbered, `${label}: select numbered page ${target}`);
        else
          await safeClick(page.getByRole('button', { name: current < target ? 'Next page' : 'Previous page' }),
            `${label}: navigate toward page ${target}`);
        await waitForCompanyPage(page, direct ? target : current + Math.sign(target - current), total, pageSize);
      }
      expect((await paginationState(page)).current, `${label}: requested page reached`).toBe(target);
    };
    const verifyAllPages = async (label: string, query: string, records: Company[]) => {
      const actual: string[] = [];
      for (let index = 1; index <= Math.ceil(records.length / pageSize); index++) {
        await selectResultPage(index, records.length, label);
        await compareSearchState(`${label} page ${index}`, query, records, index);
        actual.push(...await visibleCardKeys(page));
      }
      const expected = records.map(company => cardKey(company.name, company.attendees));
      const mismatch = multisetMismatchCounts(actual, expected);
      expect.soft(mismatch.missing, `${label}: no missing records across pages`).toBe(0);
      expect.soft(mismatch.unexpected, `${label}: no unexpected or duplicate records across pages`).toBe(0);
      expect.soft(actual.every((key, index) => key === expected[index]), `${label}: all pages follow API order`).toBe(true);
    };
    for (let startPage = 1; startPage <= directoryPages; startPage++) {
      await test.step(`Restore directory Page ${startPage} after search`, async () => {
        await selectResultPage(startPage, companies.length, 'Directory before search');
        await waitForCompanyPage(page, startPage, companies.length, pageSize);
        await compareSearchState('Directory before search', '', companies, startPage);
        if (fixtures.multiple) {
          await safeFill(input, fixtures.multiple.query, 'Enter multi-page company query');
          await compareSearchState('Enter multi-page search', fixtures.multiple.query, fixtures.multiple.records, 1);
          await verifyAllPages('Multi-page search', fixtures.multiple.query, fixtures.multiple.records);
          if (fixtures.single) {
            await safeFill(input, fixtures.single.query, 'Change to single-page company query');
            await compareSearchState('Change to single-page search', fixtures.single.query, fixtures.single.records, 1);
            await verifyAllPages('Single-page search', fixtures.single.query, fixtures.single.records);
          }
          await safeFill(input, '', 'Clear company search');
          await compareSearchState('Restore directory page', '', companies, startPage);
          await verifyAllPages('Restored directory', '', companies);
        } else if (fixtures.single) {
          await safeFill(input, fixtures.single.query, 'Enter single-page company query');
          await compareSearchState('Enter single-page search', fixtures.single.query, fixtures.single.records, 1);
          await verifyAllPages('Single-page search', fixtures.single.query, fixtures.single.records);
          await safeFill(input, '', 'Clear company search');
          await compareSearchState('Restore directory page', '', companies, startPage);
        }
        await selectResultPage(startPage, companies.length, 'Directory before no-match search');
        await waitForCompanyPage(page, startPage, companies.length, pageSize);
        await compareSearchState('Directory before no-match search', '', companies, startPage);
        await safeFill(input, fixtures.noMatch, 'Enter generated no-match query');
        await compareSearchState('No-match search', fixtures.noMatch, [], 0);
        await safeFill(input, '', 'Clear no-match company search');
        await compareSearchState('Restore directory after no-match', '', companies, startPage);
        await verifyAllPages('Restored directory after no-match', '', companies);
      });
    }
    expect(apiMethods.every(method => method === 'GET'), 'Only API reads during CDB-COM-05 search').toBe(true);
    expect(apiStatuses.every(status => status >= 200 && status < 400), 'API responses during CDB-COM-05 search succeeded').toBe(true);
    expect(apiFailures.length, 'No required API request failed during CDB-COM-05 search').toBe(0);
    expect(consoleErrors.length, `No CDB-COM-05 search console errors; sources=${consoleErrors.join(',')}`).toBe(0);
  } finally {
    page.off('request', onRequest);
    page.off('response', onResponse);
    page.off('requestfailed', onFailure);
    page.off('console', onConsole);
  }
});

for (const kind of ['uppercase', 'lowercase', 'leading space', 'trailing space'] as const) {
  test(`CDB-COM-04 ${kind} search follows approved normalization`, async ({ page }) => {
    await verifyBoundarySearch(page, kind, companies => {
      const name = companies.find(company => /^[\x20-\x7E]+$/.test(company.name) && /[a-z]/i.test(company.name))?.name;
      if (!name) return null;
      if (kind === 'uppercase') return name.toUpperCase();
      if (kind === 'lowercase') return name.toLowerCase();
      if (kind === 'leading space') return ` ${name}`;
      return `${name} `;
    });
  });
}

for (const kind of ['literal internal space', 'two consecutive internal spaces'] as const) {
  test(`CDB-COM-04 ${kind} search follows approved contains matching`, async ({ page }) => {
    await verifyBoundarySearch(page, kind, companies => {
      const name = companies.find(company => /^[\x20-\x7E]+$/.test(company.name) && /\S \S/.test(company.name))?.name;
      if (!name) return null;
      return kind === 'literal internal space' ? name : name.replace(/(\S) (\S)/, '$1  $2');
    });
  });
}

test('CDB-COM-04 punctuation search matches the actual API', async ({ page }) => {
  await verifyBoundarySearch(page, 'punctuation', companies =>
    companies.map(company => company.name.match(/[^\p{L}\p{N}\s]/u)?.[0]).find(Boolean) || null);
});

test('CDB-COM-04 Unicode query is retained and reconciled with the actual API', async ({ page }) => {
  await verifyBoundarySearch(page, 'Unicode query', () => 'Ω');
});

for (const length of [256, 512, 1024]) {
  test(`CDB-COM-04 ${length}-character query is retained and processed`, async ({ page }) => {
    await verifyBoundarySearch(page, `${length}-character`, () => 'Q'.repeat(length));
  });
}

test('CDB-COM-06 Add and Media Library dialogs close without submitting', async ({ page }) => {
  await openCompanies(page);
  await safeClick(page.getByRole('button', { name: 'Add company' }), 'Open Add company');
  const add = page.getByRole('dialog', { name: 'Add company' });
  await expect.poll(() => add.isVisible()).toBe(true);
  const input = add.locator('input[name="company"]');
  await expect.poll(() => input.isVisible()).toBe(true);
  expect(await input.getAttribute('required'), 'Company name is required').not.toBeNull();
  expect(await input.getAttribute('maxlength'), 'Approved company name limit').toBe('150');
  await safeFill(input, '   ', 'Check whitespace-only company name');
  expect(await input.evaluate((element: HTMLInputElement) => element.validity.patternMismatch),
    'Whitespace-only company name is invalid').toBe(true);
  await safeFill(input, '', 'Clear company name before Cancel');
  test.info().annotations.push({ type: 'observed frontend attributes', description: `required=${await input.getAttribute('required') !== null}; maxlength=${await input.getAttribute('maxlength')}; patternPresent=${await input.getAttribute('pattern') !== null}` });
  await safeClick(add.getByRole('button', { name: 'Media Library' }), 'Open company Media Library');
  const media = page.getByRole('dialog', { name: 'Choose company logo' });
  await expect.poll(() => media.isVisible()).toBe(true);
  await safeClick(media.getByRole('button', { name: 'Close dialog' }), 'Close company Media Library');
  await expect.poll(() => media.count()).toBe(0);
  await safeClick(add.getByRole('button', { name: 'Cancel' }), 'Cancel Add company');
  await expect.poll(() => add.count()).toBe(0);
});

test('CDB-COM-07 Edit opens the selected company and Cancel preserves API data', async ({ page }) => {
  const before = await readCompanies(page);
  await openCompanies(page);
  await expect.poll(async () => {
    const state = await paginationState(page);
    return state.current === 1 && state.start === 1 && state.total === before.length && state.cards === state.end && state.end > 0;
  }, { message: 'Company cards ready for Edit' }).toBe(true);
  const visible = cards(page);
  let selected = -1;
  for (let index = 0; index < await visible.count(); index++) {
    const candidate = (await safeRead('Read company card heading', () => visible.nth(index).locator('h3').textContent()))?.trim() || '';
    if (before.filter(c => c.name.trim() === candidate).length === 1) { selected = index; break; }
  }
  test.skip(selected < 0, 'Blocked: no visible company maps uniquely to an API ID');
  const card = visible.nth(selected);
  const name = (await safeRead('Read selected company heading', () => card.locator('h3').textContent()))?.trim() || '';
  expect(name.length > 0, 'Selected card has a name').toBe(true);
  await safeClick(card.getByRole('button', { name: /^Edit / }), 'Open selected company Edit');
  const edit = page.getByRole('dialog', { name: 'Edit company' });
  await expect.poll(() => edit.isVisible()).toBe(true);
  const input = edit.locator('input[name="company"]');
  expect((await safeRead('Read Edit company input', () => input.inputValue())) === name, 'Prefilled company matches selected card').toBe(true);
  await safeClick(edit.getByRole('button', { name: 'Cancel' }), 'Cancel Edit company');
  await expect.poll(() => edit.count()).toBe(0);
  const after = await readCompanies(page);
  const canonical = (c: Company) => JSON.stringify([c.id, c.name, c.attendees, c.logo_filename, c.logo_url]);
  const mismatch = multisetMismatchCounts(after.map(canonical), before.map(canonical));
  expect(mismatch.missing, 'No existing company removed or changed').toBe(0);
  expect(mismatch.unexpected, 'No company added or changed').toBe(0);
});

test('CDB-COM-08 attendee membership requires verified company mapping', async () => {
  test.skip(true, 'Blocked: company URL value and contacts-to-company identity mapping are not verified');
});

test('CDB-COM-10 @write one synthetic company creation', async () => {
  test.skip(true, 'Blocked: exact creation endpoint and one-request guard require read-only contract discovery');
});
