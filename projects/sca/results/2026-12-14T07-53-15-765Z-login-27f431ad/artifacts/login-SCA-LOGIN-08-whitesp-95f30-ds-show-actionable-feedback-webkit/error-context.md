# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SCA-LOGIN-08 whitespace-only fields show actionable feedback
- Location: tests/sca/login/login.spec.ts:142:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/(?:username|password).*required/i).visible().first()
Expected: visible
Timeout: 60000ms
Error: element(s) not found

Call log:
  - Expect "soft toBeVisible" getByText(/(?:username|password).*required/i).visible().first() with timeout 60000ms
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
  54  |     const app = window as unknown as {
  55  |       jQuery?: { _data: (el: Element, key: string) => { click?: unknown[] } | undefined };
  56  |     };
  57  |     const button = document.querySelector('#SignInButton');
  58  |     return document.readyState === 'complete' && button
  59  |       && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
  60  |   });
  61  | });
  62  | test.use({ viewport: { width: 1440, height: 900 } });
  63  | 
  64  | test('SCA-LOGIN-01 fields are editable and password is masked', async ({ page }) => {
  65  |   await expect(username(page)).toBeEditable();
  66  |   await expect(password(page)).toBeEditable();
  67  |   await password(page).fill(invalidPassword);
  68  |   await expect(password(page)).toHaveAttribute('type', 'password');
  69  |   await expect(submit(page)).toBeVisible();
  70  |   await expect(submit(page)).toBeEnabled();
  71  | });
  72  | 
  73  | for (const item of [
  74  |   { id: '02', name: 'both fields empty', user: '', pass: '', message: combinedFeedback, enter: false },
  75  |   { id: '03', name: 'password empty', user: invalidUsername, pass: '', message: 'Password Required!', enter: false },
  76  |   { id: '04', name: 'username empty', user: '', pass: invalidPassword, message: 'Username Required!', enter: false },
  77  |   { id: '16', name: 'Enter with both fields empty', user: '', pass: '', message: combinedFeedback, enter: true },
  78  | ]) {
  79  |   test('SCA-LOGIN-' + item.id + ' required feedback for ' + item.name, async ({ page }) => {
  80  |     await username(page).fill(item.user);
  81  |     await password(page).fill(item.pass);
  82  |     await expect(username(page)).toHaveValue(item.user);
  83  |     await expect(password(page)).toHaveValue(item.pass);
  84  |     const requests: Request[] = [];
  85  |     const record = (request: Request) => { if (isSignIn(request)) requests.push(request); };
  86  |     page.on('request', record);
  87  |     try {
  88  |       if (item.enter) await password(page).press('Enter');
  89  |       else await submit(page).click();
  90  |       await expect(inline(page)).toBeVisible();
  91  |       await expect(inline(page)).toHaveText(item.message);
  92  |       await expect.poll(async () => {
  93  |         const [field, message] = await Promise.all([password(page).boundingBox(), inline(page).boundingBox()]);
  94  |         return Boolean(field && message && message.y >= field.y + field.height);
  95  |       }, { message: 'Required-field feedback appears below Password' }).toBe(true);
  96  |       await expect(page.getByRole('dialog')).toBeHidden();
  97  |       await expect(page).toHaveURL(home);
  98  |       await expect(submit(page)).toBeVisible();
  99  |       expect(requests).toHaveLength(0);
  100 |     } finally {
  101 |       page.off('request', record);
  102 |     }
  103 |   });
  104 | }
  105 | 
  106 | async function submitUnknownUser(page: Page, value: string) {
  107 |   await username(page).fill(value);
  108 |   await password(page).fill(invalidPassword);
  109 |   const [response] = await Promise.all([
  110 |     page.waitForResponse(r => isSignIn(r.request())),
  111 |     submit(page).click(),
  112 |   ]);
  113 |   expect(response.status()).toBe(200);
  114 |   expect(await response.json()).toMatchObject({
  115 |     LoginStatus: 404,
  116 |     Result: 'Incorrect User – This user does not exist.',
  117 |   });
  118 |   const popup = dialog(page);
  119 |   await expect(popup).toBeVisible();
  120 |   await expect(popup).toContainText(unknownMessage);
  121 |   await expect(popup.getByRole('button', { name: 'OK', exact: true })).toBeVisible();
  122 |   await expect(page).toHaveURL(home);
  123 | }
  124 | 
  125 | test('SCA-LOGIN-05 rejects an unknown username', async ({ page }) => {
  126 |   await submitUnknownUser(page, invalidUsername);
  127 | });
  128 | test('SCA-LOGIN-06 incorrect-user popup offers signup and dismisses', async ({ page }) => {
  129 |   await submitUnknownUser(page, invalidUsername);
  130 |   const popup = dialog(page);
  131 |   await expect(popup.getByRole('link', { name: 'Sign up here', exact: true })).toHaveAttribute('href', '/signup');
  132 |   await popup.getByRole('button', { name: 'OK', exact: true }).click();
  133 |   await expect(popup).toBeHidden();
  134 |   await expect(page).toHaveURL(home);
  135 |   await expect(username(page)).toBeEditable();
  136 |   await expect(password(page)).toBeEditable();
  137 |   await expect(submit(page)).toBeEnabled();
  138 | });
  139 | test('SCA-LOGIN-07 rejects an unrecognized username format', async ({ page }) => {
  140 |   await submitUnknownUser(page, 'not-an-email');
  141 | });
  142 | test('SCA-LOGIN-08 whitespace-only fields show actionable feedback', async ({ page }) => {
  143 |   await username(page).fill('   ');
  144 |   await password(page).fill('   ');
  145 |   const requests: Request[] = [];
  146 |   const responses: Response[] = [];
  147 |   const onRequest = (r: Request) => { if (isSignIn(r)) requests.push(r); };
  148 |   const onResponse = (r: Response) => { if (isSignIn(r.request())) responses.push(r); };
  149 |   page.on('request', onRequest);
  150 |   page.on('response', onResponse);
  151 |   try {
  152 |     await submit(page).click();
  153 |     // Keep the UI expectation even when the server rejects the submission.
> 154 |     await expect.soft(page.getByText(/(?:username|password).*required/i).filter({ visible: true }).first()).toBeVisible();
      |                                                                                                             ^ Error: expect(locator).toBeVisible() failed
  155 |     await expect(page).toHaveURL(home);
  156 |     await expect(submit(page)).toBeVisible();
  157 |     await expect.poll(() => responses.length).toBe(requests.length);
  158 |     for (const response of responses) {
  159 |       expect(response.status()).toBe(422);
  160 |       expect(await response.json()).toMatchObject({
  161 |         username: ['The username field is required.'],
  162 |         password: ['The password field is required.'],
  163 |       });
  164 |     }
  165 |   } finally {
  166 |     page.off('request', onRequest);
  167 |     page.off('response', onResponse);
  168 |   }
  169 | });
  170 | 
  171 | for (const item of destinations) {
  172 |   test('SCA-LOGIN-' + item.id + ' opens ' + item.path, async ({ page }) => {
  173 |     const url = new URL(item.path, home).href;
  174 |     const [response] = await Promise.all([
  175 |       page.waitForResponse(r => r.url() === url && r.request().isNavigationRequest()
  176 |         && r.request().frame() === page.mainFrame()),
  177 |       link(page, item.name).click(),
  178 |     ]);
  179 |     expect(response.status()).toBe(200);
  180 |     await expect(page).toHaveURL(url);
  181 |     await expect(page.getByPlaceholder(item.field, { exact: true })).toBeVisible();
  182 |   });
  183 | }
  184 | 
  185 | test('SCA-LOGIN-12 password has the correct accessible name', async ({ page }) => {
  186 |   await expect(password(page)).toHaveAccessibleName('Password');
  187 | });
  188 | 
  189 | // SCA-LOGIN-13 through 15 await recognition of the configured staging account.
  190 | 
```