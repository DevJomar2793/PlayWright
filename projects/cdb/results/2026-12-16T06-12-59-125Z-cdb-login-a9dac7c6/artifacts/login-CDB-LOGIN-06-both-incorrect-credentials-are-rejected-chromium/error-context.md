# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-06 both incorrect credentials are rejected
- Location: tests/cdb/login/login.spec.ts:189:1

# Error details

```
Error: locator.textContent: Error: strict mode violation: getByRole('alert') resolved to 2 elements:
    1) <div role="alert" class="error-notice">…</div> aka getByRole('region', { name: 'Log in to your workspace' }).getByRole('alert')
    2) <div role="alert" aria-live="assertive" id="__next-route-announcer__"></div> aka locator('[id="__next-route-announcer__"]')

Call log:
  - waiting for getByRole('alert')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
              - textbox "Email address" [required] [ref=e58]:
                - /placeholder: you@example.com
                - text: nonexistent-cdb-qa@example.invalid
            - generic [ref=e59]: Password
            - generic [ref=e60]:
              - textbox "Password" [required] [ref=e65]:
                - /placeholder: Enter your password
                - text: CDB-QA-invalid-password-only
              - button "Show password" [ref=e66] [cursor=pointer]
          - alert [ref=e70]:
            - generic [ref=e73]: Incorrect email or password.
          - button "Log in" [ref=e74] [cursor=pointer]
        - paragraph [ref=e77]: A small hello. A world of connections.
  - alert [ref=e78]
```

# Test source

```ts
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
  51  | 
  52  | async function open(page: Page) {
  53  |   const response = await page.goto(target('/login'));
  54  |   expect(response?.status()).toBe(200);
  55  |   await expectPath(page, '/login');
  56  |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  57  | }
  58  | 
  59  | function requireCredentials() {
  60  |   test.skip(!username || !password, [
  61  |     'Blocked: missing',
  62  |     ...(!username ? ['CDB_USERNAME'] : []),
  63  |     ...(!password ? ['CDB_PASSWORD'] : []),
  64  |   ].join(' '));
  65  |   return { username: username!, password: password! };
  66  | }
  67  | 
  68  | function loginResponses(page: Page) {
  69  |   const posts: Request[] = [];
  70  |   const record = (request: Request) => {
  71  |     if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/session/login') posts.push(request);
  72  |   };
  73  |   page.on('request', record);
  74  |   return { posts, stop: () => page.off('request', record) };
  75  | }
  76  | 
  77  | function isLogin(response: Response) {
  78  |   return response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/session/login';
  79  | }
  80  | 
  81  | async function fillAndSubmit(page: Page, user: string, pass: string) {
  82  |   await email(page).fill(user);
  83  |   await secret(page).fill(pass);
  84  |   const tracker = loginResponses(page);
  85  |   const responsePromise = page.waitForResponse(isLogin);
  86  |   await submit(page).click();
  87  |   const response = await responsePromise;
  88  |   expect(await response.request().headerValue('content-type')).toContain('application/json');
  89  |   const payload = response.request().postDataJSON();
  90  |   expect(Object.keys(payload).sort()).toEqual(['email', 'password']);
  91  |   expect(typeof payload.email).toBe('string');
  92  |   expect(typeof payload.password).toBe('string');
  93  |   return { response, tracker };
  94  | }
  95  | 
  96  | async function assertUnauthenticated(page: Page) {
  97  |   await page.goto(target('/dashboard'));
  98  |   await expectPath(page, '/login');
  99  |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  100 | }
  101 | 
  102 | async function assertRejected(page: Page, user: string, pass: string) {
  103 |   await open(page);
  104 |   const { response, tracker } = await fillAndSubmit(page, user, pass);
  105 |   expect(response.status()).toBe(401);
  106 |   const body = await response.json();
  107 |   expect(body.detail === errorText).toBe(true);
> 108 |   await expect.poll(() => page.getByRole('alert').textContent().then(text => text?.trim() === errorText)).toBe(true);
      |                                                   ^ Error: locator.textContent: Error: strict mode violation: getByRole('alert') resolved to 2 elements:
  109 |   await expectPath(page, '/login');
  110 |   await assertUnauthenticated(page);
  111 |   expect(tracker.posts).toHaveLength(1);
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
```