# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SCA-LOGIN-12 password has the correct accessible name
- Location: tests/sca/login/login.spec.ts:248:1

# Error details

```
Error: expect(locator).toHaveAccessibleName(expected) failed

Locator:  getByPlaceholder('Password', { exact: true })
Expected: "Password"
Received: "UserPasswordname"
Timeout:  60000ms

Call log:
  - Expect "toHaveAccessibleName" getByPlaceholder('Password', { exact: true }) with timeout 60000ms
  - waiting for getByPlaceholder('Password', { exact: true })
    123 × locator resolved to <input id="hPw" type="password" placeholder="Password" class="form-control iBorder" aria-label="UserPasswordname"/>
        - unexpected value "UserPasswordname"

```

```yaml
- textbox "UserPasswordname":
  - /placeholder: Password
```

# Test source

```ts
  149 |       else await submit(page).click();
  150 |       await expect(inline(page)).toBeVisible();
  151 |       await expect(inline(page)).toHaveText(item.message);
  152 |       await expect.poll(async () => {
  153 |         const [field, message] = await Promise.all([password(page).boundingBox(), inline(page).boundingBox()]);
  154 |         return Boolean(field && message && message.y >= field.y + field.height);
  155 |       }, { message: 'Required-field feedback appears below Password' }).toBe(true);
  156 |       await expect(page.getByRole('dialog')).toBeHidden();
  157 |       await expect(page).toHaveURL(home);
  158 |       await expect(submit(page)).toBeVisible();
  159 |       expect(requests).toHaveLength(0);
  160 |     } finally {
  161 |       page.off('request', record);
  162 |     }
  163 |   });
  164 | }
  165 | 
  166 | async function submitUnknownUser(page: Page, value: string) {
  167 |   await username(page).fill(value);
  168 |   await password(page).fill(invalidPassword);
  169 |   const [response] = await Promise.all([
  170 |     page.waitForResponse(r => isSignIn(r.request())),
  171 |     submit(page).click(),
  172 |   ]);
  173 |   expect(response.status()).toBe(200);
  174 |   const result = await authResult(response);
  175 |   expect(result.status).toBe(404);
  176 |   expect(result.incorrectUser, 'Exact unknown-user API message').toBe(true);
  177 |   const popup = dialog(page);
  178 |   await expect(popup).toBeVisible();
  179 |   await expect(popup).toContainText(unknownMessage);
  180 |   await expect(popup.getByRole('button', { name: 'OK', exact: true })).toBeVisible();
  181 |   await expect(page).toHaveURL(home);
  182 | }
  183 | 
  184 | test('SCA-LOGIN-05 rejects an unknown username', async ({ page }) => {
  185 |   await submitUnknownUser(page, invalidUsername);
  186 | });
  187 | test('SCA-LOGIN-06 incorrect-user popup offers signup and dismisses', async ({ page }) => {
  188 |   await submitUnknownUser(page, invalidUsername);
  189 |   const popup = dialog(page);
  190 |   await expect(popup.getByRole('link', { name: 'Sign up here', exact: true })).toHaveAttribute('href', '/signup');
  191 |   await popup.getByRole('button', { name: 'OK', exact: true }).click();
  192 |   await expect(popup).toBeHidden();
  193 |   await expect(page).toHaveURL(home);
  194 |   await expect(username(page)).toBeEditable();
  195 |   await expect(password(page)).toBeEditable();
  196 |   await expect(submit(page)).toBeEnabled();
  197 | });
  198 | test('SCA-LOGIN-07 rejects an unrecognized username format', async ({ page }) => {
  199 |   await submitUnknownUser(page, 'not-an-email');
  200 | });
  201 | test('SCA-LOGIN-08 whitespace-only fields show actionable feedback', async ({ page }) => {
  202 |   await username(page).fill('   ');
  203 |   await password(page).fill('   ');
  204 |   const requests: Request[] = [];
  205 |   const responses: Response[] = [];
  206 |   const onRequest = (r: Request) => { if (isSignIn(r)) requests.push(r); };
  207 |   const onResponse = (r: Response) => { if (isSignIn(r.request())) responses.push(r); };
  208 |   page.on('request', onRequest);
  209 |   page.on('response', onResponse);
  210 |   try {
  211 |     await submit(page).click();
  212 |     // Keep the UI expectation even when the server rejects the submission.
  213 |     await expect.soft(page.getByText(/(?:username|password).*required/i).filter({ visible: true }).first()).toBeVisible();
  214 |     await expect(page).toHaveURL(home);
  215 |     await expect(submit(page)).toBeVisible();
  216 |     await expect.poll(() => responses.length).toBe(requests.length);
  217 |     for (const response of responses) {
  218 |       expect(response.status()).toBe(422);
  219 |       const body = await response.json().catch(() => null);
  220 |       expect({
  221 |         username: Array.isArray(body?.username) && body.username.includes('The username field is required.'),
  222 |         password: Array.isArray(body?.password) && body.password.includes('The password field is required.'),
  223 |       }).toEqual({
  224 |         username: true,
  225 |         password: true,
  226 |       });
  227 |     }
  228 |   } finally {
  229 |     page.off('request', onRequest);
  230 |     page.off('response', onResponse);
  231 |   }
  232 | });
  233 | 
  234 | for (const item of destinations) {
  235 |   test('SCA-LOGIN-' + item.id + ' opens ' + item.path, async ({ page }) => {
  236 |     const url = new URL(item.path, home).href;
  237 |     const [response] = await Promise.all([
  238 |       page.waitForResponse(r => r.url() === url && r.request().isNavigationRequest()
  239 |         && r.request().frame() === page.mainFrame()),
  240 |       link(page, item.name).click(),
  241 |     ]);
  242 |     expect(response.status()).toBe(200);
  243 |     await expect(page).toHaveURL(url);
  244 |     await expect(page.getByPlaceholder(item.field, { exact: true })).toBeVisible();
  245 |   });
  246 | }
  247 | 
  248 | test('SCA-LOGIN-12 password has the correct accessible name', async ({ page }) => {
> 249 |   await expect(password(page)).toHaveAccessibleName('Password');
      |                                ^ Error: expect(locator).toHaveAccessibleName(expected) failed
  250 | });
  251 | 
  252 | const sellerAccount = (page: Page) => page.getByText('Seller Account', { exact: true }).filter({ visible: true });
  253 | const wrongPasswordDialog = (page: Page) => page.getByRole('dialog', { name: 'Incorrect Password', exact: true });
  254 | 
  255 | async function submitConfiguredAccount(page: Page, useEnter = false) {
  256 |   const { user, pass } = stagingCredentials();
  257 |   await fillCredential(username(page), user);
  258 |   await fillCredential(password(page), pass);
  259 |   let requests = 0;
  260 |   const countSignIn = (request: Request) => { if (isSignIn(request)) requests++; };
  261 |   page.on('request', countSignIn);
  262 |   try {
  263 |     const [response] = await Promise.all([
  264 |       page.waitForResponse(r => isSignIn(r.request())),
  265 |       useEnter ? password(page).press('Enter') : submit(page).click(),
  266 |     ]);
  267 |     expect(response.status(), 'Sign-in HTTP status').toBe(200);
  268 |     if (!useEnter) {
  269 |       const { status } = await authResult(response);
  270 |       test.skip(status === 402 || status === 404, 'Blocked: staging rejected the configured sign-in credentials.');
  271 |       expect(status, 'Sign-in business status').toBe(200);
  272 |     }
  273 |     const denied = dialog(page).or(wrongPasswordDialog(page));
  274 |     await expect(sellerAccount(page).or(denied).first()).toBeVisible();
  275 |     test.skip(await dialog(page).isVisible() || await wrongPasswordDialog(page).isVisible(),
  276 |       'Blocked: staging did not establish a session for the configured account.');
  277 |     await expect(page).toHaveURL(new URL('/account_selection', home).href);
  278 |     await expect(sellerAccount(page)).toBeVisible();
  279 |     expect(requests, 'Sign-in POST count through account selection').toBe(1);
  280 |   } finally {
  281 |     page.off('request', countSignIn);
  282 |   }
  283 | }
  284 | 
  285 | test('SCA-LOGIN-13 configured credentials sign in by clicking Log in', async ({ page }) => {
  286 |   await submitConfiguredAccount(page);
  287 | });
  288 | 
  289 | test('SCA-LOGIN-14 recognized username with a wrong password shows retry guidance', async ({ page }) => {
  290 |   const { user, pass } = stagingCredentials();
  291 |   await fillCredential(username(page), user);
  292 |   await password(page).fill(pass === invalidPassword ? invalidPassword + '-alternative' : invalidPassword);
  293 | 
  294 |   const [response] = await Promise.all([
  295 |     page.waitForResponse(r => isSignIn(r.request())),
  296 |     submit(page).click(),
  297 |   ]);
  298 |   expect(response.status()).toBe(200);
  299 |   const result = await authResult(response);
  300 |   test.skip(result.status === 404, 'Blocked: staging did not recognize SCA_USERNAME.');
  301 |   expect(result.status).toBe(402);
  302 |   expect(result.incorrectPassword, 'Exact incorrect-password API message').toBe(true);
  303 | 
  304 |   const popup = wrongPasswordDialog(page);
  305 |   await expect(popup).toBeVisible();
  306 |   await expect(popup).toContainText('Please try again.');
  307 |   await popup.getByRole('button', { name: 'OK', exact: true }).click();
  308 |   await expect(popup).toBeHidden();
  309 |   await expect(page).toHaveURL(home);
  310 |   await expect(submit(page)).toBeVisible();
  311 | });
  312 | 
  313 | test('SCA-LOGIN-15 sign-out confirmation ends the session and protects the dashboard', async ({ page }) => {
  314 |   await submitConfiguredAccount(page);
  315 |   const dashboardUrl = new URL('/dashboard', home).href;
  316 |   const dashboard = page.locator('#DashboardSpan');
  317 |   await sellerAccount(page).click();
  318 |   await expect(page).toHaveURL(dashboardUrl);
  319 |   await expect(dashboard).toBeVisible();
  320 |   await page.waitForFunction(() => {
  321 |     const caret = document.querySelector('#User .ArrowSetting');
  322 |     const app = window as typeof window & {
  323 |       jQuery?: { _data: (element: Element, key: string) => { click?: unknown[] } | undefined };
  324 |     };
  325 |     return caret && Boolean(app.jQuery?._data(caret, 'events')?.click?.length);
  326 |   }, undefined, { timeout: 60_000 });
  327 | 
  328 |   const caret = page.locator('#User .ArrowSetting');
  329 |   const signOut = page.locator('#Settings .SignOut_top');
  330 |   const confirmation = page.getByRole('dialog').filter({ hasText: 'Are you sure you want to log out?' });
  331 |   let requests = 0;
  332 |   const countSignOut = (request: Request) => { if (isAuthPost(request, signOutPath)) requests++; };
  333 |   page.on('request', countSignOut);
  334 |   try {
  335 |     await caret.click();
  336 |     await expect(signOut).toHaveText('Sign out');
  337 |     await signOut.click();
  338 |     await expect(confirmation).toBeVisible();
  339 |     await confirmation.getByRole('button', { name: 'Cancel', exact: true }).click();
  340 |     await expect(confirmation).toBeHidden();
  341 |     await expect(dashboard).toBeVisible();
  342 |     await expect(page).toHaveURL(dashboardUrl);
  343 |     expect(requests, 'Sign-out POST count through Cancel').toBe(0);
  344 | 
  345 |     if (!(await signOut.isVisible())) await caret.click();
  346 |     await signOut.click();
  347 |     await expect(confirmation).toBeVisible();
  348 |     const [response] = await Promise.all([
  349 |       page.waitForResponse(r => isAuthPost(r.request(), signOutPath)),
```