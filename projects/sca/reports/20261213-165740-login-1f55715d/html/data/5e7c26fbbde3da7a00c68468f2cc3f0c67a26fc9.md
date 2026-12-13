# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SCA-LOGIN-08: whitespace-only input shows actionable required-field feedback
- Location: projects/sca/tests/login.spec.ts:140:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/(?:username|password).*required/i).visible().first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "soft toBeVisible" getByText(/(?:username|password).*required/i).visible().first() with timeout 5000ms
  - waiting for getByText(/(?:username|password).*required/i).visible().first()

```

```yaml
- img
- paragraph: We Do NOT Buy. We Do NOT Sell.
- paragraph: The Premier Online Auction Marketplace
- paragraph: for Scrap Catalytic Converter Sales
- link "See How ScrapCATapp Works!":
  - /url: /what_is_sca
  - button "See How ScrapCATapp Works!":
    - img
    - text: See How ScrapCATapp Works!
- link "What is the ScrapCATapp Index?":
  - /url: /what_is_sca_price_index
  - button "What is the ScrapCATapp Index?":
    - img
    - text: What is the ScrapCATapp Index?
- link "Learn more about ScrapCATapp.com":
  - /url: /learn_about_us
  - button "Learn more about ScrapCATapp.com":
    - img
    - text: Learn more about ScrapCATapp.com
- link "Sign-Up for a New Account":
  - /url: /signup
  - button "Sign-Up for a New Account":
    - img
    - text: Sign-Up for a New Account
- text:   PLATINUM $1,304 (+0)   PALLADIUM $898 (+0)   RHODIUM $7,950 (+0)
- heading "ScrapCATapp Marketplace Sales to Date" [level=5]
- paragraph: $**,***,***
- text: SINCE 2017
- img "Auctions Work!"
- link "Forgot Username/Password?":
  - /url: /forgot_password
- text: Not Registered Yet?
- link "Sign up here!":
  - /url: /signup
- text: 
- textbox "Username"
- text: 
- textbox "UserPasswordname":
  - /placeholder: Password
- link "Contact Us":
  - /url: /contact-us
- button "Log in "
```

# Test source

```ts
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
  98  |     const pendingResponse = page.waitForResponse(isSignInResponse);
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
> 162 |       .filter({ visible: true }).first()).toBeVisible();
      |                                           ^ Error: expect(locator).toBeVisible() failed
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
  199 |     await expect(page).toHaveURL(destination);
  200 |     await expect(page.getByPlaceholder(scenario.field, { exact: true })).toBeVisible();
  201 |   });
  202 | }
  203 | 
  204 | test('SCA-LOGIN-12: password input has the correct accessible name', async ({ page }) => {
  205 |   // Arrange
  206 |   const password = controls(page).password;
  207 | 
  208 |   // Act: inspect the accessible name.
  209 |   // Assert: retain this expectation despite LOGIN-OBS-02.
  210 |   await expect(password).toHaveAccessibleName('Password');
  211 | });
  212 | 
  213 | // Cases 13–14 remain blocked in the approved plan; do not invent their assertions.
  214 | 
```