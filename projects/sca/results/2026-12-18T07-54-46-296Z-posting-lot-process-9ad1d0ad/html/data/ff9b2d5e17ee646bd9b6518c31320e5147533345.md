# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: posting-lot.spec.ts >> SCA-LOT-01 seller entry and Create a LOT navigation
- Location: tests/sca/seller/posting-lot-process/posting-lot.spec.ts:155:1

# Error details

```
Error: page.waitForResponse: Test ended.
```

# Test source

```ts
  1   | import { test, expect, type Locator, type Page, type Response, type TestInfo } from '@playwright/test';
  2   | import { createHash } from 'node:crypto';
  3   | import path from 'node:path';
  4   | 
  5   | const baseURL = process.env.SCA_BASE_URL?.trim() ?? '';
  6   | const staging = URL.canParse(baseURL) ? new URL(baseURL) : undefined;
  7   | const readyPath = /^\/api\/v2\/list_of_ready_for_sale_per_seller\//;
  8   | 
  9   | test.beforeEach(() => {
  10  |   const missing = ['SCA_BASE_URL', 'SCA_USERNAME', 'SCA_PASSWORD']
  11  |     .filter(name => !process.env[name]?.trim());
  12  |   test.skip(missing.length > 0, 'Blocked: missing environment variables: ' + missing.join(', '));
  13  |   test.skip(!staging || staging.protocol !== 'https:'
  14  |     || staging.hostname !== 'www-test.scrapcatapp.com'
  15  |     || !!staging.username || !!staging.password,
  16  |     'Blocked: SCA_BASE_URL must identify the authorized SCA staging site.');
  17  | });
  18  | 
  19  | test.afterEach(async ({ page }, info) => {
  20  |   if (info.status !== 'failed' && info.status !== 'timedOut') return;
  21  |   const runId = process.env.SCA_LOT_RUN_ID;
  22  |   if (!runId) return;
  23  |   const file = path.resolve('projects/sca/screen_shots', runId,
  24  |     info.project.name + '-' + info.testId + '-' + info.retry + '.png');
  25  |   try {
  26  |     await page.screenshot({
  27  |       path: file,
  28  |       timeout: 10_000,
  29  |       animations: 'disabled',
  30  |       style: '* { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; background-image: none !important; } *::before, *::after, img, svg, video, canvas, iframe, input, textarea, select { visibility: hidden !important; }',
  31  |     });
  32  |     info.annotations.push({ type: 'screenshot', description: file });
  33  |   } catch {
  34  |     info.annotations.push({ type: 'evidence', description: 'Sanitized failure screenshot unavailable.' });
  35  |   }
  36  | });
  37  | 
  38  | function responseFor(page: Page, method: string, pathname: RegExp): Promise<Response> {
> 39  |   return page.waitForResponse(response => {
      |               ^ Error: page.waitForResponse: Test ended.
  40  |     const url = new URL(response.url());
  41  |     return response.request().method() === method && pathname.test(url.pathname)
  42  |       && url.hostname.endsWith('scrapcatapp.com');
  43  |   });
  44  | }
  45  | 
  46  | function recordWrites(page: Page): string[] {
  47  |   const writes: string[] = [];
  48  |   page.on('request', request => {
  49  |     const url = new URL(request.url());
  50  |     if (url.hostname.endsWith('scrapcatapp.com') && !['GET', 'HEAD', 'OPTIONS'].includes(request.method())
  51  |       && !url.pathname.startsWith('/cdn-cgi/rum') && !url.pathname.endsWith('/signin')) {
  52  |       writes.push(request.method() + ' ' + url.pathname);
  53  |     }
  54  |   });
  55  |   return writes;
  56  | }
  57  | 
  58  | async function fillSecret(field: Locator, value: string) {
  59  |   await field.evaluate((element, text) => {
  60  |     const input = element as HTMLInputElement;
  61  |     const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  62  |     setter?.call(input, text);
  63  |     input.dispatchEvent(new Event('input', { bubbles: true }));
  64  |     input.dispatchEvent(new Event('change', { bubbles: true }));
  65  |   }, value);
  66  | }
  67  | 
  68  | async function signInAsSeller(page: Page) {
  69  |   await page.goto('/');
  70  |   await page.waitForFunction(() => {
  71  |     const app = window as typeof window & {
  72  |       jQuery?: { _data: (element: Element, key: string) => { click?: unknown[] } | undefined };
  73  |     };
  74  |     const button = document.querySelector('#SignInButton');
  75  |     return document.readyState === 'complete' && button
  76  |       && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
  77  |   }, undefined, { timeout: 60_000 });
  78  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  79  |   await fillSecret(page.getByRole('textbox', { name: 'Username' }), process.env.SCA_USERNAME!);
  80  |   await fillSecret(page.getByPlaceholder('Password', { exact: true }), process.env.SCA_PASSWORD!);
  81  |   const [signIn] = await Promise.all([
  82  |     responseFor(page, 'POST', /^\/api\/web\/signin$/),
  83  |     page.getByRole('button', { name: /Log in/ }).click(),
  84  |   ]);
  85  |   expect(signIn.status(), 'Seller sign-in HTTP status').toBe(200);
  86  |   await expect(page).toHaveURL(/\/account_selection$/);
  87  |   await page.getByText('Seller Account', { exact: true }).filter({ visible: true }).click();
  88  |   await expect(page).toHaveURL(/\/dashboard$/);
  89  |   await expect(page.locator('#DashboardSpan')).toContainText('Seller Dashboard');
  90  | }
  91  | 
  92  | async function openCreateLot(page: Page, direct = false) {
  93  |   await signInAsSeller(page);
  94  |   const ready = responseFor(page, 'GET', readyPath);
  95  |   if (direct) await page.goto('/create_lot');
  96  |   else await page.getByRole('link', { name: 'Create a LOT' }).click();
  97  |   await expect(page).toHaveURL(/\/create_lot$/);
  98  |   const response = await ready;
  99  |   expect(response.status(), 'Ready-for-sale listing HTTP status').toBe(200);
  100 |   await expect(page.getByText('List of Closed Boxes Ready for Sale:')).toBeVisible();
  101 |   return response;
  102 | }
  103 | 
  104 | function readyCheckboxes(page: Page) {
  105 |   return page.locator('input[name="BRFS_check"]');
  106 | }
  107 | 
  108 | function generatedToken(info: TestInfo, purpose: string) {
  109 |   const runId = process.env.SCA_LOT_RUN_ID;
  110 |   if (!runId) throw new Error('SCA_LOT_RUN_ID is unavailable.');
  111 |   return createHash('sha256')
  112 |     .update([runId, info.project.name, info.testId, purpose].join(':'))
  113 |     .digest('hex').slice(0, 12);
  114 | }
  115 | 
  116 | async function randomReadyBox(page: Page, info: TestInfo) {
  117 |   const candidates = page.locator('input[name="BRFS_check"]:enabled:visible');
  118 |   await expect(candidates.first()).toBeVisible();
  119 |   const count = await candidates.count();
  120 |   const index = Number.parseInt(generatedToken(info, 'ready-box').slice(0, 8), 16) % count;
  121 |   const checkbox = candidates.nth(index);
  122 |   await expect(checkbox).toBeVisible();
  123 |   const code = (await checkbox.locator('xpath=ancestor::ul[1]/li[2]').innerText()).trim();
  124 |   expect(code, 'Ready box code').not.toBe('');
  125 |   await info.attach('generated-ready-box-selection.json', {
  126 |     body: Buffer.from(JSON.stringify({
  127 |       runId: process.env.SCA_LOT_RUN_ID,
  128 |       selectionToken: generatedToken(info, 'ready-box'),
  129 |       candidateCount: count,
  130 |       selectedIndex: index,
  131 |       source: 'visible enabled ready-for-sale checkbox; no lot POST',
  132 |     })),
  133 |     contentType: 'application/json',
  134 |   });
  135 |   return { checkbox, code };
  136 | }
  137 | 
  138 | async function openPendingLot(page: Page, alreadySignedIn = false) {
  139 |   if (!alreadySignedIn) await signInAsSeller(page);
```