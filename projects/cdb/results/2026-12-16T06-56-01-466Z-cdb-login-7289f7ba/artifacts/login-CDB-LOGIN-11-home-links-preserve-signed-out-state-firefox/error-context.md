# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-11 home links preserve signed-out state
- Location: tests/cdb/login/login.spec.ts:244:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 304
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - main [ref=f1e2]:
    - region "About your workspace" [ref=f1e3]:
      - link "SCA Contact Database home" [ref=f1e4] [cursor=pointer]:
        - /url: /
        - generic [ref=f1e6]:
          - strong [ref=f1e7]: SCA
          - generic [ref=f1e8]: Contact Database
      - generic [ref=f1e9]:
        - generic [ref=f1e10]: GOOD CONNECTIONS START HERE
        - heading "A little more personal." [level=2] [ref=f1e11]: A little morepersonal.
        - paragraph [ref=f1e12]: All your people, thoughtful designs, and next conversations. Together in one place.
        - list [ref=f1e13]:
          - listitem [ref=f1e14]: A place for every connection
          - listitem [ref=f1e18]: Email designs that feel like you
          - listitem [ref=f1e22]: Your next follow-up, made simple
        - generic [ref=f1e31]:
          - strong [ref=f1e32]: A small hello goes a long way.
          - paragraph [ref=f1e33]: Make your next one count.
      - generic [ref=f1e34]: Thoughtfully connected.
    - region "Log in to your workspace" [ref=f1e35]:
      - link "Back to home" [ref=f1e36] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e40]:
        - generic [ref=f1e46]: YOUR WORKSPACE IS WAITING
        - heading "Welcome back." [level=1] [ref=f1e47]
        - paragraph [ref=f1e48]: Log in and pick up where you left off.
        - generic [ref=f1e49]: Use your workspace email and password to log in.
        - generic [ref=f1e51]:
          - group [ref=f1e52]:
            - generic [ref=f1e53]:
              - generic [ref=f1e54]: Email address
              - textbox "Email address" [required] [ref=f1e59]:
                - /placeholder: you@example.com
            - generic [ref=f1e60]: Password
            - generic [ref=f1e61]:
              - textbox "Password" [required] [ref=f1e66]:
                - /placeholder: Enter your password
              - button "Show password" [ref=f1e67] [cursor=pointer]
          - button "Log in" [ref=f1e71] [cursor=pointer]
        - paragraph [ref=f1e75]: A small hello. A world of connections.
  - alert [ref=f1e76]
```

# Test source

```ts
  1   | import { test, expect, type Page, type Request, type Response } from '@playwright/test';
  2   | import { createHash } from 'node:crypto';
  3   | import { mkdirSync } from 'node:fs';
  4   | import path from 'node:path';
  5   | 
  6   | const base = process.env.CDB_BASE_URL?.trim();
  7   | const username = process.env.CDB_USERNAME?.trim();
  8   | const password = process.env.CDB_PASSWORD;
  9   | const invalidEmail = 'nonexistent-cdb-qa@example.invalid';
  10  | const invalidPassword = 'CDB-QA-invalid-password-only';
  11  | const errorText = 'Incorrect email or password.';
  12  | 
  13  | test.use({ viewport: { width: 1440, height: 900 } });
  14  | 
  15  | test.beforeEach(() => {
  16  |   test.skip(!base, 'Blocked: missing CDB_BASE_URL.');
  17  |   let url: URL;
  18  |   try { url = new URL(base!); }
  19  |   catch { test.skip(true, 'Blocked: CDB_BASE_URL is not a valid URL.'); return; }
  20  |   test.skip(url.protocol !== 'https:', 'Blocked: CDB_BASE_URL must use HTTPS.');
  21  | });
  22  | 
  23  | test.afterEach(async ({ page }, info) => {
  24  |   if (info.status !== 'failed' && info.status !== 'timedOut') return;
  25  |   if (new URL(page.url()).pathname !== '/login') {
  26  |     info.annotations.push({ type: 'evidence', description: 'Failure screenshot withheld outside login to avoid account data exposure.' });
  27  |     return;
  28  |   }
  29  |   const runId = process.env.CDB_LOGIN_RUN_ID;
  30  |   if (!runId) return;
  31  |   const folder = path.resolve('projects/cdb/screen_shots', runId);
  32  |   mkdirSync(folder, { recursive: true });
  33  |   const id = createHash('sha256').update(info.testId).digest('hex').slice(0, 12);
  34  |   const file = path.join(folder, `${info.project.name}-${id}-${info.retry}.png`);
  35  |   try {
  36  |     await page.screenshot({ path: file, fullPage: true, mask: [page.locator('input')] });
  37  |     info.annotations.push({ type: 'screenshot', description: file });
  38  |   } catch {
  39  |     info.annotations.push({ type: 'evidence', description: 'Failure screenshot unavailable.' });
  40  |   }
  41  | });
  42  | 
  43  | function target(pathname: string) { return new URL(pathname, base!).href; }
  44  | async function expectPath(page: Page, pathname: string) {
  45  |   await expect.poll(() => new URL(page.url()).pathname).toBe(pathname);
  46  |   await expect.poll(() => new URL(page.url()).origin).toBe(new URL(base!).origin);
  47  | }
  48  | function email(page: Page) { return page.getByLabel('Email address', { exact: true }); }
  49  | function secret(page: Page) { return page.getByLabel('Password', { exact: true }); }
  50  | function submit(page: Page) { return page.getByRole('button', { name: 'Log in', exact: true }); }
  51  | function loginAlert(page: Page) {
  52  |   return page.getByRole('region', { name: 'Log in to your workspace' }).getByRole('alert');
  53  | }
  54  | 
  55  | async function open(page: Page) {
  56  |   const response = await page.goto(target('/login'));
> 57  |   expect(response?.status()).toBe(200);
      |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  58  |   await expectPath(page, '/login');
  59  |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  60  | }
  61  | 
  62  | function requireCredentials() {
  63  |   test.skip(!username || !password, [
  64  |     'Blocked: missing',
  65  |     ...(!username ? ['CDB_USERNAME'] : []),
  66  |     ...(!password ? ['CDB_PASSWORD'] : []),
  67  |   ].join(' '));
  68  |   return { username: username!, password: password! };
  69  | }
  70  | 
  71  | function loginResponses(page: Page) {
  72  |   const posts: Request[] = [];
  73  |   const record = (request: Request) => {
  74  |     if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/session/login') posts.push(request);
  75  |   };
  76  |   page.on('request', record);
  77  |   return { posts, stop: () => page.off('request', record) };
  78  | }
  79  | 
  80  | function isLogin(response: Response) {
  81  |   return response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/session/login';
  82  | }
  83  | 
  84  | async function fillAndSubmit(page: Page, user: string, pass: string) {
  85  |   await email(page).fill(user);
  86  |   await secret(page).fill(pass);
  87  |   const tracker = loginResponses(page);
  88  |   const responsePromise = page.waitForResponse(isLogin);
  89  |   await submit(page).click();
  90  |   const response = await responsePromise;
  91  |   expect(await response.request().headerValue('content-type')).toContain('application/json');
  92  |   const payload = response.request().postDataJSON();
  93  |   expect(Object.keys(payload).sort()).toEqual(['email', 'password']);
  94  |   expect(typeof payload.email).toBe('string');
  95  |   expect(typeof payload.password).toBe('string');
  96  |   return { response, tracker };
  97  | }
  98  | 
  99  | async function assertUnauthenticated(page: Page) {
  100 |   await page.goto(target('/dashboard'));
  101 |   await expectPath(page, '/login');
  102 |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  103 | }
  104 | 
  105 | async function assertRejected(page: Page, user: string, pass: string) {
  106 |   await open(page);
  107 |   const { response, tracker } = await fillAndSubmit(page, user, pass);
  108 |   expect(response.status()).toBe(401);
  109 |   const body = await response.json();
  110 |   expect(body.detail === errorText).toBe(true);
  111 |   await expect(loginAlert(page)).toHaveText(errorText);
  112 |   await expectPath(page, '/login');
  113 |   await assertUnauthenticated(page);
  114 |   expect(tracker.posts).toHaveLength(1);
  115 |   tracker.stop();
  116 | }
  117 | 
  118 | async function assertNativeBlock(page: Page, user: string, pass: string, field: 'email' | 'password') {
  119 |   await open(page);
  120 |   await email(page).fill(user);
  121 |   await secret(page).fill(pass);
  122 |   const tracker = loginResponses(page);
  123 |   await submit(page).click();
  124 |   const input = field === 'email' ? email(page) : secret(page);
  125 |   await expect(input).toBeFocused();
  126 |   expect(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
  127 |   expect(await input.evaluate((element: HTMLInputElement) => element.validationMessage.length)).toBeGreaterThan(0);
  128 |   await expectPath(page, '/login');
  129 |   await expect(loginAlert(page)).toHaveCount(0);
  130 |   expect(tracker.posts).toHaveLength(0);
  131 |   tracker.stop();
  132 |   await assertUnauthenticated(page);
  133 | }
  134 | 
  135 | test('CDB-LOGIN-01 page content and controls', async ({ page }) => {
  136 |   await open(page);
  137 |   await expect(page).toHaveTitle('Log in · SCA Contact Database');
  138 |   await expect(page.getByText('Use your workspace email and password to log in.')).toBeVisible();
  139 |   await expect(email(page)).toBeVisible();
  140 |   await expect(secret(page)).toBeVisible();
  141 |   await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();
  142 |   await expect(submit(page)).toBeVisible();
  143 |   await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
  144 |   await expect(page.getByRole('link', { name: 'SCA Contact Database home', exact: true })).toBeVisible();
  145 |   const image = page.locator('img').first();
  146 |   await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
  147 |     element.complete && element.naturalWidth > 0 && element.naturalHeight > 0)).toBe(true);
  148 |   await expect(page.getByRole('checkbox')).toHaveCount(0);
  149 |   await expect(page.getByRole('link', { name: /forgot password/i })).toHaveCount(0);
  150 |   await expect(page.locator('select,video,iframe,embed,object')).toHaveCount(0);
  151 | });
  152 | 
  153 | test('CDB-LOGIN-02 show and hide password', async ({ page }) => {
  154 |   await open(page);
  155 |   const tracker = loginResponses(page);
  156 |   await secret(page).fill('synthetic-only');
  157 |   await expect(secret(page)).toHaveAttribute('type', 'password');
```