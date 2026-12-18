# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: posting-lot.spec.ts >> SCA-LOT-03 selecting and removing a box updates the local list
- Location: tests/sca/seller/posting-lot-process/posting-lot.spec.ts:164:1

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://www-test.scrapcatapp.com/", waiting until "load"

```

# Test source

```ts
  1   | import { test, expect, type Locator, type Page, type Response } from '@playwright/test';
  2   | import path from 'node:path';
  3   | 
  4   | const baseURL = process.env.SCA_BASE_URL?.trim() ?? '';
  5   | const staging = URL.canParse(baseURL) ? new URL(baseURL) : undefined;
  6   | const readyPath = /^\/api\/v2\/list_of_ready_for_sale_per_seller\//;
  7   | 
  8   | test.beforeEach(() => {
  9   |   const missing = ['SCA_BASE_URL', 'SCA_USERNAME', 'SCA_PASSWORD']
  10  |     .filter(name => !process.env[name]?.trim());
  11  |   test.skip(missing.length > 0, 'Blocked: missing environment variables: ' + missing.join(', '));
  12  |   test.skip(!staging || !/^https?:$/.test(staging.protocol) || !!staging.username || !!staging.password,
  13  |     'Blocked: SCA_BASE_URL must be an authorized HTTP(S) staging URL.');
  14  | });
  15  | 
  16  | test.afterEach(async ({ page }, info) => {
  17  |   if (info.status !== 'failed' && info.status !== 'timedOut') return;
  18  |   const runId = process.env.SCA_LOT_RUN_ID;
  19  |   if (!runId) return;
  20  |   const file = path.resolve('projects/sca/screen_shots', runId,
  21  |     info.project.name + '-' + info.testId + '-' + info.retry + '.png');
  22  |   try {
  23  |     await page.screenshot({
  24  |       path: file,
  25  |       timeout: 10_000,
  26  |       animations: 'disabled',
  27  |       style: '* { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; background-image: none !important; } *::before, *::after, img, svg, video, canvas, iframe, input, textarea, select { visibility: hidden !important; }',
  28  |     });
  29  |     info.annotations.push({ type: 'screenshot', description: file });
  30  |   } catch {
  31  |     info.annotations.push({ type: 'evidence', description: 'Sanitized failure screenshot unavailable.' });
  32  |   }
  33  | });
  34  | 
  35  | function responseFor(page: Page, method: string, pathname: RegExp): Promise<Response> {
  36  |   return page.waitForResponse(response => {
  37  |     const url = new URL(response.url());
  38  |     return response.request().method() === method && pathname.test(url.pathname)
  39  |       && url.hostname.endsWith('scrapcatapp.com');
  40  |   });
  41  | }
  42  | 
  43  | function recordWrites(page: Page): string[] {
  44  |   const writes: string[] = [];
  45  |   page.on('request', request => {
  46  |     const url = new URL(request.url());
  47  |     if (url.hostname.endsWith('scrapcatapp.com') && !['GET', 'HEAD', 'OPTIONS'].includes(request.method())
  48  |       && !url.pathname.startsWith('/cdn-cgi/rum') && !url.pathname.endsWith('/signin')) {
  49  |       writes.push(request.method() + ' ' + url.pathname);
  50  |     }
  51  |   });
  52  |   return writes;
  53  | }
  54  | 
  55  | async function fillSecret(field: Locator, value: string) {
  56  |   await field.evaluate((element, text) => {
  57  |     const input = element as HTMLInputElement;
  58  |     const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  59  |     setter?.call(input, text);
  60  |     input.dispatchEvent(new Event('input', { bubbles: true }));
  61  |     input.dispatchEvent(new Event('change', { bubbles: true }));
  62  |   }, value);
  63  | }
  64  | 
  65  | async function signInAsSeller(page: Page) {
> 66  |   await page.goto('/');
      |              ^ Error: page.goto: Test ended.
  67  |   await page.waitForFunction(() => {
  68  |     const app = window as typeof window & {
  69  |       jQuery?: { _data: (element: Element, key: string) => { click?: unknown[] } | undefined };
  70  |     };
  71  |     const button = document.querySelector('#SignInButton');
  72  |     return document.readyState === 'complete' && button
  73  |       && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
  74  |   }, undefined, { timeout: 60_000 });
  75  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  76  |   await fillSecret(page.getByRole('textbox', { name: 'Username' }), process.env.SCA_USERNAME!);
  77  |   await fillSecret(page.getByPlaceholder('Password', { exact: true }), process.env.SCA_PASSWORD!);
  78  |   const [signIn] = await Promise.all([
  79  |     responseFor(page, 'POST', /^\/api\/web\/signin$/),
  80  |     page.getByRole('button', { name: /Log in/ }).click(),
  81  |   ]);
  82  |   expect(signIn.status(), 'Seller sign-in HTTP status').toBe(200);
  83  |   await expect(page).toHaveURL(/\/account_selection$/);
  84  |   await page.getByText('Seller Account', { exact: true }).filter({ visible: true }).click();
  85  |   await expect(page).toHaveURL(/\/dashboard$/);
  86  |   await expect(page.locator('#DashboardSpan')).toContainText('Seller Dashboard');
  87  | }
  88  | 
  89  | async function openCreateLot(page: Page, direct = false) {
  90  |   await signInAsSeller(page);
  91  |   const ready = responseFor(page, 'GET', readyPath);
  92  |   if (direct) await page.goto('/create_lot');
  93  |   else await page.getByRole('link', { name: 'Create a LOT' }).click();
  94  |   await expect(page).toHaveURL(/\/create_lot$/);
  95  |   const response = await ready;
  96  |   expect(response.status(), 'Ready-for-sale listing HTTP status').toBe(200);
  97  |   await expect(page.getByText('List of Closed Boxes Ready for Sale:')).toBeVisible();
  98  |   return response;
  99  | }
  100 | 
  101 | function readyCheckboxes(page: Page) {
  102 |   return page.locator('input[name="BRFS_check"]');
  103 | }
  104 | 
  105 | async function firstReadyBox(page: Page) {
  106 |   const checkbox = readyCheckboxes(page).first();
  107 |   await expect(checkbox).toBeVisible();
  108 |   const code = (await checkbox.locator('xpath=ancestor::ul[1]/li[2]').innerText()).trim();
  109 |   expect(code, 'Ready box code').not.toBe('');
  110 |   return { checkbox, code };
  111 | }
  112 | 
  113 | async function openPendingLot(page: Page, alreadySignedIn = false) {
  114 |   if (!alreadySignedIn) await signInAsSeller(page);
  115 |   if (alreadySignedIn) await page.goto('/edit_lot');
  116 |   else await page.getByRole('link', { name: 'View My LOTS' }).click();
  117 |   await expect(page).toHaveURL(/\/edit_lot$/);
  118 |   const pending = page.getByRole('row').filter({
  119 |     has: page.getByRole('cell', { name: 'PENDING', exact: true }),
  120 |   }).first();
  121 |   await expect(page.getByRole('columnheader', { name: /Status/ }).first()).toBeVisible();
  122 |   await expect(page.locator('table').last().getByRole('row').nth(1)).toBeVisible();
  123 |   test.skip(await pending.count() === 0,
  124 |     'Blocked: this seller has no pending lot available for read-only inspection.');
  125 |   await pending.getByRole('link').first().click();
  126 |   await expect(page).toHaveURL(/\/lot\/\d+$/);
  127 |   await expect(page.getByText('(PENDING)', { exact: true })).toBeVisible();
  128 | }
  129 | 
  130 | test('SCA-LOT-01 seller entry and Create a LOT navigation', async ({ page }) => {
  131 |   // Arrange: beforeEach validates the authorized seller environment.
  132 |   // Act: follow the recorded navigation.
  133 |   await openCreateLot(page);
  134 |   // Assert: both the page and seller navigation rendered.
  135 |   await expect(page.getByText('Create LOT for Sale')).toBeVisible();
  136 |   await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).toBeVisible();
  137 | });
  138 | 
  139 | test('SCA-LOT-02 ready box rows and displayed totals', async ({ page }) => {
  140 |   // Arrange/Act: capture the listing request before navigating.
  141 |   const response = await openCreateLot(page);
  142 |   const boxes = readyCheckboxes(page);
  143 |   await expect(boxes.first()).toBeVisible();
  144 |   const totals = await boxes.evaluateAll(inputs => {
  145 |     const rows = inputs.map(input => input.closest('ul')?.querySelectorAll(':scope > li') ?? []);
  146 |     const number = (value: string | null | undefined) => Number((value ?? '').replace(/[^0-9.-]/g, '')) || 0;
  147 |     return {
  148 |       count: rows.length,
  149 |       units: rows.reduce((sum, cells) => sum + number(cells[3]?.textContent), 0),
  150 |       feu: rows.reduce((sum, cells) => sum + number(cells[4]?.textContent), 0),
  151 |     };
  152 |   });
  153 |   const totalRow = page.locator('ul').filter({ has: page.locator('li').filter({ hasText: /^Total$/ }) })
  154 |     .filter({ hasText: String(totals.count) }).first();
  155 |   await expect(totalRow).toBeVisible();
  156 |   const cells = await totalRow.locator(':scope > li').allInnerTexts();
  157 |   expect(Number(cells[1]), 'Displayed box total').toBe(totals.count);
  158 |   expect(Number(cells[3]), 'Displayed unit total').toBe(totals.units);
  159 |   expect(Number(cells[4]), 'Displayed FEU total').toBeCloseTo(totals.feu, 2);
  160 |   // Response-body field mapping was unavailable in MCP exploration.
  161 |   expect(response.ok()).toBe(true);
  162 | });
  163 | 
  164 | test('SCA-LOT-03 selecting and removing a box updates the local list', async ({ page }) => {
  165 |   await openCreateLot(page);
  166 |   const { checkbox, code } = await firstReadyBox(page);
```