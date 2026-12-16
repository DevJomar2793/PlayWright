# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-13 no-JavaScript credential exposure >> synthetic credentials must not appear in URL query
- Location: tests/cdb/login/login.spec.ts:285:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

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
```

# Test source

```ts
  192 | test('CDB-LOGIN-06 both incorrect credentials are rejected', async ({ page }) => {
  193 |   await assertRejected(page, invalidEmail, invalidPassword);
  194 | });
  195 | 
  196 | test('CDB-LOGIN-07 email is required', async ({ page }) => {
  197 |   const data = requireCredentials();
  198 |   await assertNativeBlock(page, '', data.password, 'email');
  199 | });
  200 | 
  201 | test('CDB-LOGIN-08 password is required', async ({ page }) => {
  202 |   const data = requireCredentials();
  203 |   await assertNativeBlock(page, data.username, '', 'password');
  204 | });
  205 | 
  206 | test('CDB-LOGIN-09 both fields are required', async ({ page }) => {
  207 |   await open(page);
  208 |   const tracker = loginResponses(page);
  209 |   await submit(page).click();
  210 |   await expect(email(page)).toBeFocused();
  211 |   for (const input of [email(page), secret(page)]) {
  212 |     expect(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
  213 |     expect(await input.evaluate((element: HTMLInputElement) => element.validationMessage.length)).toBeGreaterThan(0);
  214 |   }
  215 |   await expect(loginAlert(page)).toHaveCount(0);
  216 |   expect(tracker.posts).toHaveLength(0);
  217 |   tracker.stop();
  218 |   await assertUnauthenticated(page);
  219 | });
  220 | 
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
  249 |       await open(page);
  250 |       const link = page.getByRole('link', { name, exact: true });
  251 |       await expect(link).toHaveAttribute('href', '/');
  252 |       await link.click();
  253 |       await expect(page.getByRole('heading', { name: 'Good connections. Great follow-ups.' })).toBeVisible();
  254 |       await expectPath(page, '/');
  255 |       await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
  256 |     } finally {
  257 |       await context.close();
  258 |     }
  259 |   }
  260 | });
  261 | 
  262 | test('CDB-LOGIN-12 desktop layout and diagnostics', async ({ page }) => {
  263 |   let pageErrors = 0;
  264 |   const failedRequests: string[] = [];
  265 |   page.on('pageerror', () => { pageErrors += 1; });
  266 |   page.on('requestfailed', request => {
  267 |     const reason = request.failure()?.errorText ?? 'unknown';
  268 |     if (!/abort|cancel/i.test(reason)) failedRequests.push(new URL(request.url()).pathname);
  269 |   });
  270 |   await open(page);
  271 |   await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  272 |   const form = page.locator('form');
  273 |   await expect.poll(() => form.evaluate(element => {
  274 |     const box = element.getBoundingClientRect();
  275 |     return box.left >= 0 && box.right <= innerWidth;
  276 |   })).toBe(true);
  277 |   await expect.poll(() => page.locator('img').evaluateAll((images: HTMLImageElement[]) =>
  278 |     images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  279 |   expect(pageErrors).toBe(0);
  280 |   expect(failedRequests).toEqual([]);
  281 | });
  282 | 
  283 | test.describe('CDB-LOGIN-13 no-JavaScript credential exposure', () => {
  284 |   test.use({ javaScriptEnabled: false });
  285 |   test('synthetic credentials must not appear in URL query', async ({ page }) => {
  286 |     await open(page);
  287 |     await email(page).fill('synthetic-qa@example.invalid');
  288 |     await secret(page).fill('synthetic-only');
  289 |     await submit(page).click();
  290 |     const url = new URL(page.url());
  291 |     // Inspect only key presence. Never report or attach query values.
> 292 |     expect(url.searchParams.has('email')).toBe(false);
      |                                           ^ Error: expect(received).toBe(expected) // Object.is equality
  293 |     expect(url.searchParams.has('password')).toBe(false);
  294 |   });
  295 | });
  296 | 
```