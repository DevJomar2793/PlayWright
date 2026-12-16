# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-11 home links preserve signed-out state
- Location: tests/cdb/login/login.spec.ts:244:1

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('link', { name: 'SCA Contact Database', exact: true })
Expected: "/"
Timeout: 60000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('link', { name: 'SCA Contact Database', exact: true }) with timeout 60000ms
  - waiting for getByRole('link', { name: 'SCA Contact Database', exact: true })

```

```yaml
- main:
  - region "About your workspace":
    - link "SCA Contact Database home":
      - /url: /
      - strong: SCA
      - text: Contact Database
    - text: GOOD CONNECTIONS START HERE
    - heading "A little more personal." [level=2]
    - paragraph: All your people, thoughtful designs, and next conversations. Together in one place.
    - list:
      - listitem: A place for every connection
      - listitem: Email designs that feel like you
      - listitem: Your next follow-up, made simple
    - strong: A small hello goes a long way.
    - paragraph: Make your next one count.
    - text: Thoughtfully connected.
  - region "Log in to your workspace":
    - link "Back to home":
      - /url: /
    - text: YOUR WORKSPACE IS WAITING
    - heading "Welcome back." [level=1]
    - paragraph: Log in and pick up where you left off.
    - text: Use your workspace email and password to log in.
    - group:
      - text: Email address
      - textbox "Email address" [required]:
        - /placeholder: you@example.com
      - text: Password
      - textbox "Password" [required]:
        - /placeholder: Enter your password
      - button "Show password"
    - button "Log in"
    - paragraph: A small hello. A world of connections.
- alert
```

# Test source

```ts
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
  158 |   await page.getByRole('button', { name: 'Show password' }).click();
  159 |   await expect(secret(page)).toHaveAttribute('type', 'text');
  160 |   await page.getByRole('button', { name: 'Hide password' }).click();
  161 |   await expect(secret(page)).toHaveAttribute('type', 'password');
  162 |   await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();
  163 |   expect(tracker.posts).toHaveLength(0);
  164 |   tracker.stop();
  165 | });
  166 | 
  167 | test('CDB-LOGIN-03 configured credentials open dashboard', async ({ page }) => {
  168 |   const data = requireCredentials();
  169 |   await open(page);
  170 |   const { response, tracker } = await fillAndSubmit(page, data.username, data.password);
  171 |   expect(response.status()).toBe(200);
  172 |   const body = await response.json();
  173 |   expect(body.active).toBe(true);
  174 |   expect(body.profile !== null && typeof body.profile === 'object').toBe(true);
  175 |   const profileKeys = Object.keys(body.profile ?? {});
  176 |   for (const key of ['id', 'name', 'email', 'role', 'created_at']) expect(profileKeys).toContain(key);
  177 |   await expectPath(page, '/dashboard');
  178 |   expect(tracker.posts).toHaveLength(1);
  179 |   tracker.stop();
  180 | });
  181 | 
  182 | test('CDB-LOGIN-04 incorrect password is rejected', async ({ page }) => {
  183 |   const data = requireCredentials();
  184 |   await assertRejected(page, data.username, invalidPassword);
  185 | });
  186 | 
  187 | test('CDB-LOGIN-05 incorrect email is rejected', async ({ page }) => {
  188 |   const data = requireCredentials();
  189 |   await assertRejected(page, invalidEmail, data.password);
  190 | });
  191 | 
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
  244 | test('CDB-LOGIN-11 home links preserve signed-out state', async ({ page }) => {
  245 |   for (const name of ['Back to home', 'SCA Contact Database']) {
  246 |     await open(page);
  247 |     const link = page.getByRole('link', { name, exact: true });
> 248 |     await expect(link).toHaveAttribute('href', '/');
      |                        ^ Error: expect(locator).toHaveAttribute(expected) failed
  249 |     await link.click();
  250 |     await expectPath(page, '/login');
  251 |   }
  252 | });
  253 | 
  254 | test('CDB-LOGIN-12 desktop layout and diagnostics', async ({ page }) => {
  255 |   let pageErrors = 0;
  256 |   const failedRequests: string[] = [];
  257 |   page.on('pageerror', () => { pageErrors += 1; });
  258 |   page.on('requestfailed', request => {
  259 |     const reason = request.failure()?.errorText ?? 'unknown';
  260 |     if (!/abort|cancel/i.test(reason)) failedRequests.push(new URL(request.url()).pathname);
  261 |   });
  262 |   await open(page);
  263 |   await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  264 |   const form = page.locator('form');
  265 |   await expect.poll(() => form.evaluate(element => {
  266 |     const box = element.getBoundingClientRect();
  267 |     return box.left >= 0 && box.right <= innerWidth;
  268 |   })).toBe(true);
  269 |   await expect.poll(() => page.locator('img').evaluateAll((images: HTMLImageElement[]) =>
  270 |     images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  271 |   expect(pageErrors).toBe(0);
  272 |   expect(failedRequests).toEqual([]);
  273 | });
  274 | 
  275 | test.describe('CDB-LOGIN-13 no-JavaScript credential exposure', () => {
  276 |   test.use({ javaScriptEnabled: false });
  277 |   test('synthetic credentials must not appear in URL query', async ({ page }) => {
  278 |     await open(page);
  279 |     await email(page).fill('synthetic-qa@example.invalid');
  280 |     await secret(page).fill('synthetic-only');
  281 |     await submit(page).click();
  282 |     const url = new URL(page.url());
  283 |     // Inspect only key presence. Never report or attach query values.
  284 |     expect(url.searchParams.has('email')).toBe(false);
  285 |     expect(url.searchParams.has('password')).toBe(false);
  286 |   });
  287 | });
  288 | 
```