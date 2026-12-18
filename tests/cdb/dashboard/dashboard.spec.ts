import { test, expect, type Page } from '@playwright/test';

test.beforeEach(() => {
  if (!process.env.CDB_BASE_URL) throw new Error('Blocked: missing CDB_BASE_URL');
  if (new URL(process.env.CDB_BASE_URL).origin !== 'https://cdb.dev.ckt.ph') throw new Error('Blocked: unapproved CDB_BASE_URL');
});

test('CDB-DASH-01 unauthenticated access boundary', async ({ page }) => {
  await test.step('Observe the actual session response and login redirect', async () => {
    const session = page.waitForResponse(response => new URL(response.url()).pathname === '/api/session'
      && response.request().method() === 'GET' && new URL(response.url()).origin === 'https://cdb.dev.ckt.ph');
    await page.goto('/dashboard');
    expect((await session).status()).toBe(200);
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  });
});

// These cases retain the approved plan IDs without inventing unobserved contracts.
const blockers = [
  ['03', 'summary API reconciliation', 'Dashboard read endpoints and response-to-card mapping not observed.'],
  ['04', 'activity date range', 'Date-range semantics, selected-state contract and timezone not confirmed.'],
  ['05', 'activity summaries and chart', 'Summary/chart click effects and populated fixture not confirmed.'],
  ['06', 'recent-send search', 'Search matching, normalization, limits and filtered-empty feedback unconfirmed.'],
  ['07', 'status filter', 'Actual options and populated filter fixture not confirmed.'],
  ['10', 'menus and keyboard', 'Menu interaction and keyboard model not observed.'],
  ['13', 'failure and loading states', 'Actual read endpoints and error/recovery contract needed before mocking.'],
  ['14', 'populated activity and permissions', 'Authorized populated fixture and role requirements unavailable.'],
] as const;
for (const [id, title, reason] of blockers) {
  test(`CDB-DASH-${id} ${title}`, async () => { test.skip(true, 'Blocked: ' + reason); });
}

test.describe('bounded authenticated dashboard inspection', () => {
  let page: Page;
  test.beforeAll(async ({ browser }, info) => {
    if (!process.env.CDB_BASE_URL || new URL(process.env.CDB_BASE_URL).origin !== 'https://cdb.dev.ckt.ph') {
      throw new Error('Blocked: missing or unapproved CDB_BASE_URL');
    }
    test.skip(info.project.name !== process.env.CDB_DASHBOARD_AUTH_PROJECT,
      'Blocked: select one approved dashboard browser using CDB_DASHBOARD_AUTH_PROJECT.');
    const missing = ['CDB_USERNAME', 'CDB_PASSWORD'].filter(key => !process.env[key]);
    if (missing.length) throw new Error('Blocked: missing ' + missing.join(', '));
    if (info.retry || info.repeatEachIndex) throw new Error('Blocked: repeated credentialed attempts not authorized');
    // One shared read-only browser context bounds the whole group to one login.
    const { viewport, isMobile, hasTouch, userAgent, deviceScaleFactor } = info.project.use;
    page = await browser.newPage({ viewport, isMobile, hasTouch, userAgent, deviceScaleFactor });
    await page.goto(new URL('/login', process.env.CDB_BASE_URL!).href);
    for (const [label, value] of [['Email address', process.env.CDB_USERNAME!], ['Password', process.env.CDB_PASSWORD!]]) {
      await page.getByRole('textbox', { name: label, exact: true }).evaluate((input: HTMLInputElement, secret) => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, secret);
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, value);
    }
    const login = page.waitForResponse(response => new URL(response.url()).origin === 'https://cdb.dev.ckt.ph'
      && new URL(response.url()).pathname === '/api/session/login' && response.request().method() === 'POST');
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    expect((await login).status()).toBe(200);
    await expect(page).toHaveURL(/\/dashboard$/);
  });
  test.beforeEach(async () => {
    // Reset page-local state between read-only checks without authenticating again.
    if (page) await page.goto(new URL('/dashboard', process.env.CDB_BASE_URL!).href);
  });
  test.afterAll(async () => { if (page) await page.context().close(); });

  test('CDB-DASH-02 authenticated structure', async () => {
    await test.step('Verify observed dashboard sections', async () => {
      await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
      for (const name of ['Email activity', 'Sender account', 'Quick actions', 'Recent templates']) {
        await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
      }
      await expect(page.getByRole('textbox', { name: 'Search recent sends' })).toBeVisible();
      await expect(page.getByRole('combobox', { name: 'Filter sends by status' })).toBeVisible();
    });
  });

  test('CDB-DASH-08 empty activity state', async () => {
    await expect(page.getByRole('heading', { name: 'Email activity', exact: true })).toBeVisible();
    const empty = page.getByRole('heading', { name: 'No email activity yet', exact: true });
    test.skip(await empty.count() === 0, 'Blocked: account no longer supplies the observed empty-activity fixture.');
    await expect(empty).toBeVisible();
  });

  test('CDB-DASH-09 navigation and quick actions', async () => {
    await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
    // Verify hrefs without activating compose/create or changing record state.
    for (const href of ['/contacts', '/companies', '/tradeshows', '/users', '/templates', '/authorization', '/media-library', '/send-mail?view=compose']) {
      expect(await page.locator('a').evaluateAll((links, target) => links.some(link => link.getAttribute('href') === target), href), 'Observed navigation destination exists').toBe(true);
    }
    await expect(page.getByRole('link', { name: /Create a template/ })).toHaveAttribute('href', '/templates?create=1');
  });

  test('CDB-DASH-11 recent templates', async () => {
    await expect(page.getByRole('heading', { name: 'Recent templates', exact: true })).toBeVisible();
    const links = page.locator('a');
    const pairs = await links.evaluateAll(elements => {
      const hrefs = elements.map(element => element.getAttribute('href') || '');
      const edits = hrefs.filter(href => /^\/templates\/[^/]+\/edit$/.test(href));
      return { count: edits.length, mapped: edits.every(href => hrefs.includes('/send-mail?template=' + href.split('/')[2])) };
    });
    test.skip(pairs.count === 0, 'Blocked: no recent template fixture.');
    expect(pairs.mapped, 'Each edit link has a matching compose-from-template destination').toBe(true);
  });

  test('CDB-DASH-12 responsive resources @mobile', async () => {
    await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const image of await page.locator('img:visible').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(async () => {
        expect(await image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
      }).toPass({ timeout: 60_000 });
    }
    await expect(page.locator('video,audio,iframe')).toHaveCount(0);
  });
});
