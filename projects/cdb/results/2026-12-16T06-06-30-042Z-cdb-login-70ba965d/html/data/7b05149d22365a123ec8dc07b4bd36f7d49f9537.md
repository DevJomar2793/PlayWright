# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-13 no-JavaScript credential exposure >> synthetic credentials must not appear in URL query
- Location: tests/cdb/login/login.spec.ts:266:3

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
  173 |   for (const key of ['id', 'name', 'email', 'role', 'created_at']) expect(profileKeys).toContain(key);
  174 |   await expectPath(page, '/dashboard');
  175 |   expect(tracker.posts).toHaveLength(1);
  176 |   tracker.stop();
  177 | });
  178 | 
  179 | test('CDB-LOGIN-04 incorrect password is rejected', async ({ page }) => {
  180 |   const data = requireCredentials();
  181 |   await assertRejected(page, data.username, invalidPassword);
  182 | });
  183 | 
  184 | test('CDB-LOGIN-05 incorrect email is rejected', async ({ page }) => {
  185 |   const data = requireCredentials();
  186 |   await assertRejected(page, invalidEmail, data.password);
  187 | });
  188 | 
  189 | test('CDB-LOGIN-06 both incorrect credentials are rejected', async ({ page }) => {
  190 |   await assertRejected(page, invalidEmail, invalidPassword);
  191 | });
  192 | 
  193 | test('CDB-LOGIN-07 email is required', async ({ page }) => {
  194 |   const data = requireCredentials();
  195 |   await assertNativeBlock(page, '', data.password, 'email');
  196 | });
  197 | 
  198 | test('CDB-LOGIN-08 password is required', async ({ page }) => {
  199 |   const data = requireCredentials();
  200 |   await assertNativeBlock(page, data.username, '', 'password');
  201 | });
  202 | 
  203 | test('CDB-LOGIN-09 both fields are required', async ({ page }) => {
  204 |   await open(page);
  205 |   const tracker = loginResponses(page);
  206 |   await submit(page).click();
  207 |   await expect(email(page)).toBeFocused();
  208 |   for (const input of [email(page), secret(page)]) {
  209 |     expect(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
  210 |     expect(await input.evaluate((element: HTMLInputElement) => element.validationMessage.length)).toBeGreaterThan(0);
  211 |   }
  212 |   await expect(page.getByRole('alert')).toHaveCount(0);
  213 |   expect(tracker.posts).toHaveLength(0);
  214 |   tracker.stop();
  215 |   await assertUnauthenticated(page);
  216 | });
  217 | 
  218 | test('CDB-LOGIN-10 whitespace-only email blocks login', async ({ page }) => {
  219 |   await open(page);
  220 |   await email(page).fill('   ');
  221 |   await secret(page).fill('   ');
  222 |   const tracker = loginResponses(page);
  223 |   await submit(page).click();
  224 |   await expect(email(page)).toBeFocused();
  225 |   expect(await email(page).evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
  226 |   expect(await secret(page).inputValue()).toBe('   ');
  227 |   await expect(page.getByRole('alert')).toHaveCount(0);
  228 |   expect(tracker.posts).toHaveLength(0);
  229 |   tracker.stop();
  230 |   await assertUnauthenticated(page);
  231 | });
  232 | 
  233 | test('CDB-LOGIN-11 home links preserve signed-out state', async ({ page }) => {
  234 |   for (const name of ['Back to home', 'SCA Contact Database']) {
  235 |     await open(page);
  236 |     const link = page.getByRole('link', { name, exact: true });
  237 |     await expect(link).toHaveAttribute('href', '/');
  238 |     await link.click();
  239 |     await expectPath(page, '/login');
  240 |   }
  241 | });
  242 | 
  243 | test('CDB-LOGIN-12 desktop layout and diagnostics', async ({ page }) => {
  244 |   let pageErrors = 0;
  245 |   const failedRequests: string[] = [];
  246 |   page.on('pageerror', () => { pageErrors += 1; });
  247 |   page.on('requestfailed', request => {
  248 |     const reason = request.failure()?.errorText ?? 'unknown';
  249 |     if (!/abort|cancel/i.test(reason)) failedRequests.push(new URL(request.url()).pathname);
  250 |   });
  251 |   await open(page);
  252 |   await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  253 |   const form = page.locator('form');
  254 |   await expect.poll(() => form.evaluate(element => {
  255 |     const box = element.getBoundingClientRect();
  256 |     return box.left >= 0 && box.right <= innerWidth;
  257 |   })).toBe(true);
  258 |   await expect.poll(() => page.locator('img').evaluateAll((images: HTMLImageElement[]) =>
  259 |     images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  260 |   expect(pageErrors).toBe(0);
  261 |   expect(failedRequests).toEqual([]);
  262 | });
  263 | 
  264 | test.describe('CDB-LOGIN-13 no-JavaScript credential exposure', () => {
  265 |   test.use({ javaScriptEnabled: false });
  266 |   test('synthetic credentials must not appear in URL query', async ({ page }) => {
  267 |     await open(page);
  268 |     await email(page).fill('synthetic-qa@example.invalid');
  269 |     await secret(page).fill('synthetic-only');
  270 |     await submit(page).click();
  271 |     const url = new URL(page.url());
  272 |     // Inspect only key presence. Never report or attach query values.
> 273 |     expect(url.searchParams.has('email')).toBe(false);
      |                                           ^ Error: expect(received).toBe(expected) // Object.is equality
  274 |     expect(url.searchParams.has('password')).toBe(false);
  275 |   });
  276 | });
  277 | 
```