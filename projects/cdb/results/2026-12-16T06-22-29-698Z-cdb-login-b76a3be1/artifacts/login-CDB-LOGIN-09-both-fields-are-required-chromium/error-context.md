# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-09 both fields are required
- Location: tests/cdb/login/login.spec.ts:203:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('alert')
Expected: 0
Received: 1
Timeout:  60000ms

Call log:
  - Expect "toHaveCount" getByRole('alert') with timeout 60000ms
  - waiting for getByRole('alert')
    123 × locator resolved to 1 element
        - unexpected value "1"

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
      - generic [ref=e39]:
        - generic [ref=e45]: YOUR WORKSPACE IS WAITING
        - heading "Welcome back." [level=1] [ref=e46]
        - paragraph [ref=e47]: Log in and pick up where you left off.
        - generic [ref=e48]: Use your workspace email and password to log in.
        - generic [ref=e50]:
          - group [ref=e51]:
            - generic [ref=e52]:
              - generic [ref=e53]: Email address
              - textbox "Email address" [active] [required] [ref=e58]:
                - /placeholder: you@example.com
            - generic [ref=e59]: Password
            - generic [ref=e60]:
              - textbox "Password" [required] [ref=e65]:
                - /placeholder: Enter your password
              - button "Show password" [ref=e66] [cursor=pointer]
          - button "Log in" [ref=e70] [cursor=pointer]
        - paragraph [ref=e73]: A small hello. A world of connections.
  - alert [ref=e74]
```

# Test source

```ts
  112 |   tracker.stop();
  113 | }
  114 | 
  115 | async function assertNativeBlock(page: Page, user: string, pass: string, field: 'email' | 'password') {
  116 |   await open(page);
  117 |   await email(page).fill(user);
  118 |   await secret(page).fill(pass);
  119 |   const tracker = loginResponses(page);
  120 |   await submit(page).click();
  121 |   const input = field === 'email' ? email(page) : secret(page);
  122 |   await expect(input).toBeFocused();
  123 |   expect(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
  124 |   expect(await input.evaluate((element: HTMLInputElement) => element.validationMessage.length)).toBeGreaterThan(0);
  125 |   await expectPath(page, '/login');
  126 |   await expect(page.getByRole('alert')).toHaveCount(0);
  127 |   expect(tracker.posts).toHaveLength(0);
  128 |   tracker.stop();
  129 |   await assertUnauthenticated(page);
  130 | }
  131 | 
  132 | test('CDB-LOGIN-01 page content and controls', async ({ page }) => {
  133 |   await open(page);
  134 |   await expect(page).toHaveTitle('Log in · SCA Contact Database');
  135 |   await expect(page.getByText('Use your workspace email and password to log in.')).toBeVisible();
  136 |   await expect(email(page)).toBeVisible();
  137 |   await expect(secret(page)).toBeVisible();
  138 |   await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();
  139 |   await expect(submit(page)).toBeVisible();
  140 |   await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
  141 |   await expect(page.getByRole('link', { name: 'SCA Contact Database' })).toBeVisible();
  142 |   const image = page.locator('img').first();
  143 |   await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
  144 |     element.complete && element.naturalWidth > 0 && element.naturalHeight > 0)).toBe(true);
  145 |   await expect(page.getByRole('checkbox')).toHaveCount(0);
  146 |   await expect(page.getByRole('link', { name: /forgot password/i })).toHaveCount(0);
  147 |   await expect(page.locator('select,video,iframe,embed,object')).toHaveCount(0);
  148 | });
  149 | 
  150 | test('CDB-LOGIN-02 show and hide password', async ({ page }) => {
  151 |   await open(page);
  152 |   const tracker = loginResponses(page);
  153 |   await secret(page).fill('synthetic-only');
  154 |   await expect(secret(page)).toHaveAttribute('type', 'password');
  155 |   await page.getByRole('button', { name: 'Show password' }).click();
  156 |   await expect(secret(page)).toHaveAttribute('type', 'text');
  157 |   await page.getByRole('button', { name: 'Hide password' }).click();
  158 |   await expect(secret(page)).toHaveAttribute('type', 'password');
  159 |   await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();
  160 |   expect(tracker.posts).toHaveLength(0);
  161 |   tracker.stop();
  162 | });
  163 | 
  164 | test('CDB-LOGIN-03 configured credentials open dashboard', async ({ page }) => {
  165 |   const data = requireCredentials();
  166 |   await open(page);
  167 |   const { response, tracker } = await fillAndSubmit(page, data.username, data.password);
  168 |   expect(response.status()).toBe(200);
  169 |   const body = await response.json();
  170 |   expect(body.active).toBe(true);
  171 |   expect(body.profile !== null && typeof body.profile === 'object').toBe(true);
  172 |   const profileKeys = Object.keys(body.profile ?? {});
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
> 212 |   await expect(page.getByRole('alert')).toHaveCount(0);
      |                                         ^ Error: expect(locator).toHaveCount(expected) failed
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
  273 |     expect(url.searchParams.has('email')).toBe(false);
  274 |     expect(url.searchParams.has('password')).toBe(false);
  275 |   });
  276 | });
  277 | 
```