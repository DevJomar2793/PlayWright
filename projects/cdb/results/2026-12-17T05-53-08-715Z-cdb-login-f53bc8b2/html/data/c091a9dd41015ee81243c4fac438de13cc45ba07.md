# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-13 no-JavaScript credential exposure >> synthetic credentials must not appear in URL query
- Location: tests/cdb/login/login.spec.ts:299:3

# Error details

```
Error: Outgoing login request must not contain an email query key

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

```
Error: Outgoing login request must not contain a password query key

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

```
Error: Final login URL must not contain an email query key

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

```
Error: Final login URL must not contain a password query key

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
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
    - generic [ref=f1e39]:
      - generic [ref=f1e45]: YOUR WORKSPACE IS WAITING
      - heading "Welcome back." [level=1] [ref=f1e46]
      - paragraph [ref=f1e47]: Log in and pick up where you left off.
      - generic [ref=f1e48]: Use your workspace email and password to log in.
      - generic [ref=f1e50]:
        - group [ref=f1e51]:
          - generic [ref=f1e52]:
            - generic [ref=f1e53]: Email address
            - textbox "Email address" [required] [ref=f1e58]:
              - /placeholder: you@example.com
          - generic [ref=f1e59]: Password
          - generic [ref=f1e60]:
            - textbox "Password" [active] [required] [ref=f1e65]:
              - /placeholder: Enter your password
            - button "Show password" [ref=f1e66] [cursor=pointer]
        - button "Log in" [ref=f1e70] [cursor=pointer]
      - paragraph [ref=f1e73]: A small hello. A world of connections.
```

# Test source

```ts
  221 | test('CDB-LOGIN-10 whitespace-only email blocks login', async ({ page, browserName }) => {
  222 |   await open(page);
  223 |   await email(page).fill('   ');
  224 |   await secret(page).fill('   ');
  225 |   const tracker = loginResponses(page);
  226 |   await submit(page).click();
  227 |   await expect(email(page)).toBeFocused();
  228 |   expect(await email(page).inputValue()).toBe('');
  229 |   const validity = await email(page).evaluate((element: HTMLInputElement) => ({
  230 |     valid: element.validity.valid,
  231 |     valueMissing: element.validity.valueMissing,
  232 |     typeMismatch: element.validity.typeMismatch,
  233 |   }));
  234 |   expect(validity.valid).toBe(false);
  235 |   // Firefox reports typeMismatch for whitespace-only email; the other engines report valueMissing.
  236 |   expect(browserName === 'firefox' ? validity.typeMismatch : validity.valueMissing).toBe(true);
  237 |   expect(await secret(page).inputValue()).toBe('   ');
  238 |   await expect(loginAlert(page)).toHaveCount(0);
  239 |   expect(tracker.posts).toHaveLength(0);
  240 |   tracker.stop();
  241 |   await assertUnauthenticated(page);
  242 | });
  243 | 
  244 | test('CDB-LOGIN-11 home links preserve signed-out state', async ({ browser }) => {
  245 |   for (const name of ['Back to home', 'SCA Contact Database home']) {
  246 |     const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  247 |     try {
  248 |       const page = await context.newPage();
  249 |       const link = page.getByRole('link', { name, exact: true });
  250 | 
  251 |       // 1. Open login and check the link's accessible name, visibility, and destination.
  252 |       await test.step(`${name}: verify the login-page link`, async () => {
  253 |         await open(page);
  254 |         await expect(link).toBeVisible();
  255 |         await expect(link).toHaveAttribute('href', '/');
  256 |       });
  257 | 
  258 |       // 2. Follow the link and check the public homepage and signed-out entry point.
  259 |       await test.step(`${name}: navigate to the public homepage`, async () => {
  260 |         await link.click();
  261 |         await expect(page.getByRole('heading', { name: 'Good connections. Great follow-ups.' })).toBeVisible();
  262 |         await expectPath(page, '/');
  263 |         await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
  264 |       });
  265 | 
  266 |       // 3. Confirm the protected dashboard still redirects to login.
  267 |       await test.step(`${name}: preserve the signed-out session`, async () => {
  268 |         await assertUnauthenticated(page);
  269 |       });
  270 |     } finally {
  271 |       await context.close();
  272 |     }
  273 |   }
  274 | });
  275 | 
  276 | test('CDB-LOGIN-12 desktop layout and diagnostics', async ({ page }) => {
  277 |   let pageErrors = 0;
  278 |   const failedRequests: string[] = [];
  279 |   page.on('pageerror', () => { pageErrors += 1; });
  280 |   page.on('requestfailed', request => {
  281 |     const reason = request.failure()?.errorText ?? 'unknown';
  282 |     if (!/abort|cancel/i.test(reason)) failedRequests.push(new URL(request.url()).pathname);
  283 |   });
  284 |   await open(page);
  285 |   await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  286 |   const form = page.locator('form');
  287 |   await expect.poll(() => form.evaluate(element => {
  288 |     const box = element.getBoundingClientRect();
  289 |     return box.left >= 0 && box.right <= innerWidth;
  290 |   })).toBe(true);
  291 |   await expect.poll(() => page.locator('img').evaluateAll((images: HTMLImageElement[]) =>
  292 |     images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  293 |   expect(pageErrors).toBe(0);
  294 |   expect(failedRequests).toEqual([]);
  295 | });
  296 | 
  297 | test.describe('CDB-LOGIN-13 no-JavaScript credential exposure', () => {
  298 |   test.use({ javaScriptEnabled: false });
  299 |   test('synthetic credentials must not appear in URL query', async ({ page }) => {
  300 |     await open(page);
  301 |     const nonce = randomUUID().slice(0, 12);
  302 |     const outgoing = { email: false, password: false };
  303 |     page.on('request', request => {
  304 |       if (!request.isNavigationRequest()) return;
  305 |       const url = new URL(request.url());
  306 |       if (url.pathname !== '/login') return;
  307 |       outgoing.email ||= url.searchParams.has('email');
  308 |       outgoing.password ||= url.searchParams.has('password');
  309 |     });
  310 |     await email(page).fill(`qa-${nonce}@example.invalid`);
  311 |     await secret(page).fill(`synthetic-${nonce}`);
  312 |     await submit(page).click();
  313 |     const url = new URL(page.url());
  314 |     // Clear synthetic field values before Playwright captures failure evidence.
  315 |     await email(page).fill('');
  316 |     await secret(page).fill('');
  317 |     // Inspect only key presence. Never report or attach query values.
  318 |     expect.soft(outgoing.email, 'Outgoing login request must not contain an email query key').toBe(false);
  319 |     expect.soft(outgoing.password, 'Outgoing login request must not contain a password query key').toBe(false);
  320 |     expect.soft(url.searchParams.has('email'), 'Final login URL must not contain an email query key').toBe(false);
> 321 |     expect.soft(url.searchParams.has('password'), 'Final login URL must not contain a password query key').toBe(false);
      |                                                                                                            ^ Error: Final login URL must not contain a password query key
  322 |   });
  323 | });
  324 | 
```