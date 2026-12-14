# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SCA-LOGIN-12: password input has the correct accessible name
- Location: projects/sca/tests/login.spec.ts:225:1

# Error details

```
Error: expect(locator).toHaveAccessibleName(expected) failed

Locator:  getByPlaceholder('Password', { exact: true })
Expected: "Password"
Received: "UserPasswordname"
Timeout:  5000ms

Call log:
  - Expect "toHaveAccessibleName" getByPlaceholder('Password', { exact: true }) with timeout 5000ms
  - waiting for getByPlaceholder('Password', { exact: true })
    14 × locator resolved to <input id="hPw" type="password" placeholder="Password" class="form-control iBorder" aria-label="UserPasswordname"/>
       - unexpected value "UserPasswordname"

```

```yaml
- textbox "UserPasswordname":
  - /placeholder: Password
```

# Test source

```ts
  131 | test('SCA-LOGIN-06: incorrect-user popup offers signup and can be dismissed', async ({ page, baseURL }) => {
  132 |   // Arrange
  133 |   const login = controls(page);
  134 |   await login.username.fill(invalidUsername);
  135 |   await login.password.fill(invalidPassword);
  136 |   const pendingResponse = page.waitForResponse(isSignInResponse);
  137 |   const [response] = await Promise.all([pendingResponse, login.submit.click()]);
  138 |   expect(response.status()).toBe(200);
  139 |   expect(await response.json()).toMatchObject({
  140 |     LoginStatus: 404,
  141 |     Result: 'Incorrect User – This user does not exist.',
  142 |   });
  143 |   const dialog = page.getByRole('dialog', { name: 'Incorrect User' });
  144 |   await expect(dialog).toBeVisible();
  145 |   await expect(dialog.getByRole('heading', { name: 'Incorrect User', exact: true })).toBeVisible();
  146 |   await expect(dialog).toContainText('This user does not exist.');
  147 |   await expect(dialog.getByRole('link', { name: 'Sign up here', exact: true }))
  148 |     .toHaveAttribute('href', /\/?signup$/);
  149 | 
  150 |   // Act
  151 |   await dialog.getByRole('button', { name: 'OK', exact: true }).click();
  152 | 
  153 |   // Assert
  154 |   await expect(dialog).toBeHidden();
  155 |   await expect(login.username).toBeEditable();
  156 |   await expect(login.password).toBeEditable();
  157 |   await expect(login.submit).toBeEnabled();
  158 |   await expect(page).toHaveURL(new URL('/', baseURL!).href);
  159 | });
  160 | 
  161 | test('SCA-LOGIN-08: whitespace-only input shows actionable required-field feedback', async ({ page, baseURL }) => {
  162 |   // Arrange
  163 |   const login = controls(page);
  164 |   const requests: Request[] = [];
  165 |   const responses: Response[] = [];
  166 |   const recordRequest = (request: Request) => {
  167 |     if (isSignInRequest(request)) requests.push(request);
  168 |   };
  169 |   const recordResponse = (response: Response) => {
  170 |     if (isSignInResponse(response)) responses.push(response);
  171 |   };
  172 |   page.on('request', recordRequest);
  173 |   page.on('response', recordResponse);
  174 |   try {
  175 |     await login.username.fill('   ');
  176 |     await login.password.fill('   ');
  177 | 
  178 |     // Act
  179 |     await login.submit.click();
  180 | 
  181 |     // Assert: retain the approved UX expectation despite LOGIN-OBS-01.
  182 |     await expect.soft(page.getByText(/(?:username|password).*required/i)
  183 |       .filter({ visible: true }).first()).toBeVisible();
  184 |     await expect(page).toHaveURL(new URL('/', baseURL!).href);
  185 |     await expect.poll(() => responses.length).toBe(requests.length);
  186 |     for (const response of responses) {
  187 |       expect(response.status()).toBe(422);
  188 |       expect(await response.json()).toMatchObject({
  189 |         username: ['The username field is required.'],
  190 |         password: ['The password field is required.'],
  191 |       });
  192 |     }
  193 |   } finally {
  194 |     page.off('request', recordRequest);
  195 |     page.off('response', recordResponse);
  196 |   }
  197 | });
  198 | 
  199 | for (const scenario of [
  200 |   { id: '09', name: 'recovery', control: 'recovery' as const, path: '/forgot_password', field: 'Enter your Email Address Here!' },
  201 |   { id: '10', name: 'signup', control: 'signup' as const, path: '/signup', field: 'First Name' },
  202 |   { id: '11', name: 'contact', control: 'contact' as const, path: '/contact-us', field: 'First Name' },
  203 | ]) {
  204 |   test(`SCA-LOGIN-${scenario.id}: ${scenario.name} link opens the expected form`, async ({ page, baseURL }) => {
  205 |     // Arrange
  206 |     const destination = new URL(scenario.path, baseURL!).href;
  207 |     const pendingResponse = page.waitForResponse(response =>
  208 |       response.request().isNavigationRequest()
  209 |       && response.request().frame() === page.mainFrame()
  210 |       && response.url() === destination);
  211 | 
  212 |     // Act
  213 |     const [response] = await Promise.all([
  214 |       pendingResponse,
  215 |       controls(page)[scenario.control].click(),
  216 |     ]);
  217 | 
  218 |     // Assert: navigation only; never submit the destination form.
  219 |     expect(response.status()).toBe(200);
  220 |     await expect(page).toHaveURL(destination);
  221 |     await expect(page.getByPlaceholder(scenario.field, { exact: true })).toBeVisible();
  222 |   });
  223 | }
  224 | 
  225 | test('SCA-LOGIN-12: password input has the correct accessible name', async ({ page }) => {
  226 |   // Arrange
  227 |   const password = controls(page).password;
  228 | 
  229 |   // Act: inspect the accessible name.
  230 |   // Assert: retain this expectation despite LOGIN-OBS-02.
> 231 |   await expect(password).toHaveAccessibleName('Password');
      |                          ^ Error: expect(locator).toHaveAccessibleName(expected) failed
  232 | });
  233 | 
  234 | // Cases 13–15 require a recognized staging account and follow-up exploration.
  235 | 
```