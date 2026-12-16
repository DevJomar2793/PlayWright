# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-10 whitespace-only email blocks login
- Location: tests/cdb/login/login.spec.ts:221:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - main [ref=e2]:
    - region "About your workspace" [ref=e3]:
      - link "SCA Contact Database home" [ref=e4] [cursor=pointer]:
        - /url: /
        - generic [ref=e6]:
          - strong [ref=e7]: SCA
          - generic [ref=e8]: Contact Database
      - generic [ref=e9]:
        - generic [ref=e10]: GOOD CONNECTIONS START HERE
        - heading "A little more personal." [level=2] [ref=e11]: A little morepersonal.
        - paragraph [ref=e12]: All your people, thoughtful designs, and next conversations. Together in one place.
        - list [ref=e13]:
          - listitem [ref=e14]: A place for every connection
          - listitem [ref=e18]: Email designs that feel like you
          - listitem [ref=e22]: Your next follow-up, made simple
        - generic [ref=e31]:
          - strong [ref=e32]: A small hello goes a long way.
          - paragraph [ref=e33]: Make your next one count.
      - generic [ref=e34]: Thoughtfully connected.
    - region "Log in to your workspace" [ref=e35]:
      - link "Back to home" [ref=e36] [cursor=pointer]:
        - /url: /
      - generic [ref=e40]:
        - generic [ref=e46]: YOUR WORKSPACE IS WAITING
        - heading "Welcome back." [level=1] [ref=e47]
        - paragraph [ref=e48]: Log in and pick up where you left off.
        - generic [ref=e49]: Use your workspace email and password to log in.
        - generic [ref=e51]:
          - group [ref=e52]:
            - generic [ref=e53]:
              - generic [ref=e54]: Email address
              - textbox "Email address" [active] [required] [ref=e59]:
                - /placeholder: you@example.com
            - generic [ref=e60]: Password
            - generic [ref=e61]:
              - textbox "Password" [required] [ref=e66]:
                - /placeholder: Enter your password
              - button "Show password" [ref=e67] [cursor=pointer]
          - button "Log in" [ref=e71] [cursor=pointer]
        - paragraph [ref=e75]: A small hello. A world of connections.
  - alert [ref=e76]
```

# Test source

```ts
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
  144 |   await expect(page.getByRole('link', { name: 'SCA Contact Database' })).toBeVisible();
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
  221 | test('CDB-LOGIN-10 whitespace-only email blocks login', async ({ page }) => {
  222 |   await open(page);
  223 |   await email(page).fill('   ');
  224 |   await secret(page).fill('   ');
  225 |   const tracker = loginResponses(page);
  226 |   await submit(page).click();
  227 |   await expect(email(page)).toBeFocused();
> 228 |   expect(await email(page).evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
      |                                                                                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  229 |   expect(await secret(page).inputValue()).toBe('   ');
  230 |   await expect(loginAlert(page)).toHaveCount(0);
  231 |   expect(tracker.posts).toHaveLength(0);
  232 |   tracker.stop();
  233 |   await assertUnauthenticated(page);
  234 | });
  235 | 
  236 | test('CDB-LOGIN-11 home links preserve signed-out state', async ({ page }) => {
  237 |   for (const name of ['Back to home', 'SCA Contact Database']) {
  238 |     await open(page);
  239 |     const link = page.getByRole('link', { name, exact: true });
  240 |     await expect(link).toHaveAttribute('href', '/');
  241 |     await link.click();
  242 |     await expectPath(page, '/login');
  243 |   }
  244 | });
  245 | 
  246 | test('CDB-LOGIN-12 desktop layout and diagnostics', async ({ page }) => {
  247 |   let pageErrors = 0;
  248 |   const failedRequests: string[] = [];
  249 |   page.on('pageerror', () => { pageErrors += 1; });
  250 |   page.on('requestfailed', request => {
  251 |     const reason = request.failure()?.errorText ?? 'unknown';
  252 |     if (!/abort|cancel/i.test(reason)) failedRequests.push(new URL(request.url()).pathname);
  253 |   });
  254 |   await open(page);
  255 |   await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  256 |   const form = page.locator('form');
  257 |   await expect.poll(() => form.evaluate(element => {
  258 |     const box = element.getBoundingClientRect();
  259 |     return box.left >= 0 && box.right <= innerWidth;
  260 |   })).toBe(true);
  261 |   await expect.poll(() => page.locator('img').evaluateAll((images: HTMLImageElement[]) =>
  262 |     images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  263 |   expect(pageErrors).toBe(0);
  264 |   expect(failedRequests).toEqual([]);
  265 | });
  266 | 
  267 | test.describe('CDB-LOGIN-13 no-JavaScript credential exposure', () => {
  268 |   test.use({ javaScriptEnabled: false });
  269 |   test('synthetic credentials must not appear in URL query', async ({ page }) => {
  270 |     await open(page);
  271 |     await email(page).fill('synthetic-qa@example.invalid');
  272 |     await secret(page).fill('synthetic-only');
  273 |     await submit(page).click();
  274 |     const url = new URL(page.url());
  275 |     // Inspect only key presence. Never report or attach query values.
  276 |     expect(url.searchParams.has('email')).toBe(false);
  277 |     expect(url.searchParams.has('password')).toBe(false);
  278 |   });
  279 | });
  280 | 
```