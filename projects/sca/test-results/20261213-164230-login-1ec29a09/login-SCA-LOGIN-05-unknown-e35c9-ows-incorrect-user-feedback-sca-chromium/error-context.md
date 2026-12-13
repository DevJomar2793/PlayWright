# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SCA-LOGIN-05: unknown username shows incorrect-user feedback
- Location: projects/sca/tests/login.spec.ts:93:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e9]:
    - generic [ref=e10]:
      - paragraph [ref=e11]: We Do NOT Buy. We Do NOT Sell.
      - generic [ref=e12]:
        - paragraph [ref=e13]: The Premier Online Auction Marketplace
        - paragraph [ref=e14]: for Scrap Catalytic Converter Sales
    - generic [ref=e15]:
      - link [ref=e16] [cursor=pointer]:
        - /url: what_is_sca
        - button "See How ScrapCATapp Works!" [ref=e17]:
          - generic [ref=e20]:
            - generic [ref=e21]: See How
            - generic [ref=e22]: ScrapCATapp Works!
      - link [ref=e23] [cursor=pointer]:
        - /url: what_is_sca_price_index
        - button "What is the ScrapCATapp Index?" [ref=e24]:
          - generic [ref=e27]:
            - generic [ref=e28]: What is the
            - generic [ref=e29]: ScrapCATapp Index?
    - generic [ref=e30]:
      - link [ref=e31] [cursor=pointer]:
        - /url: learn_about_us
        - button "Learn more about ScrapCATapp.com" [ref=e32]:
          - generic [ref=e35]:
            - generic [ref=e36]: Learn more about
            - generic [ref=e37]: ScrapCATapp.com
      - link [ref=e38] [cursor=pointer]:
        - /url: signup
        - button "Sign-Up for a New Account" [ref=e39]:
          - generic [ref=e42]:
            - generic [ref=e43]: Sign-Up for a
            - generic [ref=e44]: New Account
    - generic [ref=e46]:
      - generic [ref=e47]:
        - generic [ref=e48]:
          - generic [ref=e49]: 
          - generic [ref=e51]: 
        - generic [ref=e53]:
          - generic [ref=e54]: PLATINUM
          - generic [ref=e55]: $1,304
          - generic [ref=e56]: (+0)
      - generic [ref=e57]:
        - generic [ref=e58]:
          - generic [ref=e59]: 
          - generic [ref=e61]: 
        - generic [ref=e63]:
          - generic [ref=e64]: PALLADIUM
          - generic [ref=e65]: $898
          - generic [ref=e66]: (+0)
      - generic [ref=e67]:
        - generic [ref=e68]:
          - generic [ref=e69]: 
          - generic [ref=e71]: 
        - generic [ref=e73]:
          - generic [ref=e74]: RHODIUM
          - generic [ref=e75]: $7,950
          - generic [ref=e76]: (+0)
    - generic [ref=e77]:
      - heading "ScrapCATapp Marketplace Sales to Date" [level=5] [ref=e78]
      - paragraph [ref=e79]: $**,***,***
      - text: SINCE 2017
  - generic [ref=e80]:
    - img "Auctions Work!" [ref=e85]
    - generic [ref=e86]:
      - generic [ref=e87]:
        - link "Forgot Username/Password?" [ref=e89] [cursor=pointer]:
          - /url: forgot_password
        - generic [ref=e90]:
          - text: Not Registered Yet?
          - link "Sign up here!" [ref=e92] [cursor=pointer]:
            - /url: signup
      - generic [ref=e93]:
        - generic [ref=e94]:
          - generic [ref=e95]:
            - generic [ref=e96]: 
            - textbox "Username" [ref=e99]: qa.invalid@example.invalid
          - generic [ref=e100]:
            - generic [ref=e101]: 
            - textbox "UserPasswordname" [ref=e104]:
              - /placeholder: Password
              - text: invalid-qa-password
        - generic [ref=e105]:
          - link "Contact Us" [ref=e106] [cursor=pointer]:
            - /url: contact-us
          - button "Log in " [active] [ref=e110] [cursor=pointer]:
            - text: Log in
            - generic [ref=e111]: 
```

# Test source

```ts
  1   | import { test, expect, type Page, type Request, type Response } from '@playwright/test';
  2   | 
  3   | // Approved synthetic invalid data, never supplied account credentials.
  4   | const invalidUsername = 'qa.invalid@example.invalid';
  5   | const invalidPassword = 'invalid-qa-password';
  6   | const signInEndpoint = 'https://scaapi-docker-staging-rpnlb.scrapcatapp.com/api/web/signin';
  7   | 
  8   | function isSignInRequest(request: Request): boolean {
  9   |   return request.method() === 'POST' && request.url() === signInEndpoint;
  10  | }
  11  | 
  12  | function isSignInResponse(response: Response): boolean {
  13  |   return isSignInRequest(response.request());
  14  | }
  15  | 
  16  | function controls(page: Page) {
  17  |   return {
  18  |     username: page.getByRole('textbox', { name: 'Username', exact: true }),
  19  |     password: page.getByPlaceholder('Password', { exact: true }),
  20  |     submit: page.getByRole('button', { name: /Log in/ }),
  21  |     recovery: page.getByRole('link', { name: 'Forgot Username/Password?', exact: true }).filter({ visible: true }),
  22  |     signup: page.getByRole('link', { name: 'Sign up here!', exact: true }),
  23  |     contact: page.getByRole('link', { name: 'Contact Us', exact: true }).filter({ visible: true }),
  24  |   };
  25  | }
  26  | 
  27  | test.beforeEach(async ({ page, baseURL }) => {
  28  |   test.skip(!baseURL, 'Blocked: missing or empty SCA_BASE_URL.');
  29  | 
  30  |   // Use only the authorized test environment; do not print rejected values.
  31  |   let authorized = false;
  32  |   try {
  33  |     const url = new URL(baseURL!);
  34  |     authorized = url.origin === 'https://www-test.scrapcatapp.com'
  35  |       && url.pathname === '/' && !url.search && !url.hash
  36  |       && !url.username && !url.password;
  37  |   } catch {
  38  |     // Malformed environment values are blocked without exposing their contents.
  39  |   }
  40  |   test.skip(!authorized, 'Blocked: SCA_BASE_URL must identify the authorized SCA test homepage.');
  41  | 
  42  |   await page.goto('/');
  43  |   await expect(controls(page).submit).toBeVisible();
  44  | });
  45  | 
  46  | test('SCA-LOGIN-01: login controls are visible and the password is masked', async ({ page }) => {
  47  |   // Arrange
  48  |   const login = controls(page);
  49  | 
  50  |   // Act: inspect the initial login controls.
  51  |   // Assert
  52  |   for (const control of Object.values(login)) {
  53  |     await expect(control).toBeVisible();
  54  |     await expect(control).toBeEnabled();
  55  |   }
  56  |   await expect(login.password).toHaveAttribute('type', 'password');
  57  | });
  58  | 
  59  | for (const scenario of [
  60  |   { id: '02', name: 'both fields empty', username: '', password: '', message: 'Username & Password Required!' },
  61  |   { id: '03', name: 'username only', username: invalidUsername, password: '', message: 'Password Required!' },
  62  |   { id: '04', name: 'password only', username: '', password: invalidPassword, message: 'Username Required!' },
  63  | ]) {
  64  |   test(`SCA-LOGIN-${scenario.id}: required-field feedback for ${scenario.name}`, async ({ page, baseURL }) => {
  65  |     // Arrange
  66  |     const login = controls(page);
  67  |     const signInRequests: Request[] = [];
  68  |     const recordRequest = (request: Request) => {
  69  |       if (isSignInRequest(request)) signInRequests.push(request);
  70  |     };
  71  |     page.on('request', recordRequest);
  72  |     try {
  73  |       await login.username.fill(scenario.username);
  74  |       await login.password.fill(scenario.password);
  75  | 
  76  |       // Act
  77  |       await login.submit.click();
  78  | 
  79  |       // Assert: requests are observed through completion of inline validation.
  80  |       await expect(page.getByText(scenario.message, { exact: true })).toBeVisible();
  81  |       await expect(page).toHaveURL(new URL('/', baseURL!).href);
  82  |       expect(signInRequests).toHaveLength(0);
  83  |     } finally {
  84  |       page.off('request', recordRequest);
  85  |     }
  86  |   });
  87  | }
  88  | 
  89  | for (const scenario of [
  90  |   { id: '05', name: 'unknown username', username: invalidUsername },
  91  |   { id: '07', name: 'unrecognized username format', username: 'not-an-email' },
  92  | ]) {
  93  |   test(`SCA-LOGIN-${scenario.id}: ${scenario.name} shows incorrect-user feedback`, async ({ page, baseURL }) => {
  94  |     // Arrange
  95  |     const login = controls(page);
  96  |     await login.username.fill(scenario.username);
  97  |     await login.password.fill(invalidPassword);
> 98  |     const pendingResponse = page.waitForResponse(isSignInResponse);
      |                                  ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  99  | 
  100 |     // Act
  101 |     const [response] = await Promise.all([pendingResponse, login.submit.click()]);
  102 | 
  103 |     // Assert
  104 |     expect(response.status()).toBe(200);
  105 |     expect(await response.json()).toMatchObject({
  106 |       LoginStatus: 404,
  107 |       Result: 'Incorrect User – This user does not exist.',
  108 |     });
  109 |     const dialog = page.getByRole('dialog', { name: 'Incorrect User' });
  110 |     await expect(dialog).toBeVisible();
  111 |     await expect(dialog).toContainText('This user does not exist.');
  112 |     await expect(dialog.getByRole('button', { name: 'OK', exact: true })).toBeVisible();
  113 |     await expect(page).toHaveURL(new URL('/', baseURL!).href);
  114 |   });
  115 | }
  116 | 
  117 | test('SCA-LOGIN-06: incorrect-user popup offers signup and can be dismissed', async ({ page }) => {
  118 |   // Arrange
  119 |   const login = controls(page);
  120 |   await login.username.fill(invalidUsername);
  121 |   await login.password.fill(invalidPassword);
  122 |   const pendingResponse = page.waitForResponse(isSignInResponse);
  123 |   const [response] = await Promise.all([pendingResponse, login.submit.click()]);
  124 |   expect(response.status()).toBe(200);
  125 |   const dialog = page.getByRole('dialog', { name: 'Incorrect User' });
  126 |   await expect(dialog).toBeVisible();
  127 |   await expect(dialog.getByRole('link', { name: 'Sign up here', exact: true }))
  128 |     .toHaveAttribute('href', /\/?signup$/);
  129 | 
  130 |   // Act
  131 |   await dialog.getByRole('button', { name: 'OK', exact: true }).click();
  132 | 
  133 |   // Assert
  134 |   await expect(dialog).toBeHidden();
  135 |   await expect(login.username).toBeEditable();
  136 |   await expect(login.password).toBeEditable();
  137 |   await expect(login.submit).toBeEnabled();
  138 | });
  139 | 
  140 | test('SCA-LOGIN-08: whitespace-only input shows actionable required-field feedback', async ({ page, baseURL }) => {
  141 |   // Arrange
  142 |   const login = controls(page);
  143 |   const requests: Request[] = [];
  144 |   const responses: Response[] = [];
  145 |   const recordRequest = (request: Request) => {
  146 |     if (isSignInRequest(request)) requests.push(request);
  147 |   };
  148 |   const recordResponse = (response: Response) => {
  149 |     if (isSignInResponse(response)) responses.push(response);
  150 |   };
  151 |   page.on('request', recordRequest);
  152 |   page.on('response', recordResponse);
  153 |   try {
  154 |     await login.username.fill('   ');
  155 |     await login.password.fill('   ');
  156 | 
  157 |     // Act
  158 |     await login.submit.click();
  159 | 
  160 |     // Assert: retain the approved UX expectation despite LOGIN-OBS-01.
  161 |     await expect.soft(page.getByText(/(?:username|password).*required/i)
  162 |       .filter({ visible: true }).first()).toBeVisible();
  163 |     await expect(page).toHaveURL(new URL('/', baseURL!).href);
  164 |     await expect.poll(() => responses.length).toBe(requests.length);
  165 |     for (const response of responses) {
  166 |       expect(response.status()).toBe(422);
  167 |       expect(await response.json()).toMatchObject({
  168 |         username: ['The username field is required.'],
  169 |         password: ['The password field is required.'],
  170 |       });
  171 |     }
  172 |   } finally {
  173 |     page.off('request', recordRequest);
  174 |     page.off('response', recordResponse);
  175 |   }
  176 | });
  177 | 
  178 | for (const scenario of [
  179 |   { id: '09', name: 'recovery', control: 'recovery' as const, path: '/forgot_password', field: 'Enter your Email Address Here!' },
  180 |   { id: '10', name: 'signup', control: 'signup' as const, path: '/signup', field: 'First Name' },
  181 |   { id: '11', name: 'contact', control: 'contact' as const, path: '/contact-us', field: 'First Name' },
  182 | ]) {
  183 |   test(`SCA-LOGIN-${scenario.id}: ${scenario.name} link opens the expected form`, async ({ page, baseURL }) => {
  184 |     // Arrange
  185 |     const destination = new URL(scenario.path, baseURL!).href;
  186 |     const pendingResponse = page.waitForResponse(response =>
  187 |       response.request().isNavigationRequest()
  188 |       && response.request().frame() === page.mainFrame()
  189 |       && response.url() === destination);
  190 | 
  191 |     // Act
  192 |     const [response] = await Promise.all([
  193 |       pendingResponse,
  194 |       controls(page)[scenario.control].click(),
  195 |     ]);
  196 | 
  197 |     // Assert: navigation only; never submit the destination form.
  198 |     expect(response.status()).toBe(200);
```