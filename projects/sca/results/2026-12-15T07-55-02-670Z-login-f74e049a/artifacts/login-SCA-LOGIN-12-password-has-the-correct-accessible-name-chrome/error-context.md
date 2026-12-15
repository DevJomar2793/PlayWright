# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SCA-LOGIN-12 password has the correct accessible name
- Location: tests/sca/login/login.spec.ts:331:1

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
  232 | });
  233 | test('SCA-LOGIN-06 incorrect-user popup offers signup and dismisses', async ({ page }) => {
  234 |   await submitUnknownUser(page, invalidUsername);
  235 |   const popup = dialog(page);
  236 |   await expect(popup.getByRole('link', { name: 'Sign up here', exact: true })).toHaveAttribute('href', '/signup');
  237 |   await popup.getByRole('button', { name: 'OK', exact: true }).click();
  238 |   await expect(popup).toBeHidden();
  239 |   await expect(page).toHaveURL(home);
  240 |   await expect(username(page)).toBeEditable();
  241 |   await expect(password(page)).toBeEditable();
  242 |   await expect(submit(page)).toBeEnabled();
  243 | });
  244 | test('SCA-LOGIN-07 rejects an unrecognized username format', async ({ page }) => {
  245 |   await submitUnknownUser(page, 'not-an-email');
  246 | });
  247 | test('SCA-LOGIN-08 whitespace-only fields show actionable feedback', async ({ page }) => {
  248 |   const whitespace = '   ';
  249 |   await username(page).fill(whitespace);
  250 |   await password(page).fill(whitespace);
  251 |   await expect(username(page)).toHaveValue(whitespace);
  252 |   await expect(password(page)).toHaveValue(whitespace);
  253 | 
  254 |   const requests: Request[] = [];
  255 |   const responses: Response[] = [];
  256 |   let nativeDialogs = 0;
  257 |   const onRequest = (r: Request) => { if (isSignIn(r)) requests.push(r); };
  258 |   const onResponse = (r: Response) => { if (isSignIn(r.request())) responses.push(r); };
  259 |   const onDialog = async (dialog: Dialog) => {
  260 |     nativeDialogs++;
  261 |     await dialog.dismiss();
  262 |   };
  263 |   page.on('request', onRequest);
  264 |   page.on('response', onResponse);
  265 |   page.on('dialog', onDialog);
  266 |   try {
  267 |     await submit(page).click();
  268 |     await expect.poll(async () => responses.length > 0
  269 |       || (await inline(page).isVisible() && Boolean((await inline(page).innerText()).trim())),
  270 |     { message: 'Submission produces field feedback or a sign-in response' }).toBe(true);
  271 |     await expect.poll(() => responses.length - requests.length, {
  272 |       message: 'Each sign-in request received a response',
  273 |     }).toBe(0);
  274 | 
  275 |     for (const response of responses) {
  276 |       const payload = response.request().postDataJSON();
  277 |       const body = await response.json().catch(() => null);
  278 |       const evidence = {
  279 |         httpStatus: response.status(),
  280 |         usernameSentAsSpaces: payload?.username === whitespace,
  281 |         passwordSentAsSpaces: payload?.password === whitespace,
  282 |         username: Array.isArray(body?.username) && body.username.includes('The username field is required.'),
  283 |         password: Array.isArray(body?.password) && body.password.includes('The password field is required.'),
  284 |       };
  285 |       await test.info().attach('Whitespace sign-in response checks', {
  286 |         body: JSON.stringify(evidence, null, 2),
  287 |         contentType: 'application/json',
  288 |       });
  289 |       expect(evidence, 'Submitted spaces and API field validation').toEqual({
  290 |         httpStatus: 422,
  291 |         usernameSentAsSpaces: true,
  292 |         passwordSentAsSpaces: true,
  293 |         username: true,
  294 |         password: true,
  295 |       });
  296 |     }
  297 | 
  298 |     const message = inline(page);
  299 |     await expect.soft(message, 'Whitespace-only credentials show combined required-field feedback')
  300 |       .toHaveText(combinedFeedback);
  301 |     await expect.soft(message).toBeVisible();
  302 |     await expect.poll(async () => {
  303 |       const [field, feedback] = await Promise.all([password(page).boundingBox(), message.boundingBox()]);
  304 |       return Boolean(field && feedback && feedback.y >= field.y + field.height);
  305 |     }, { message: 'Required-field feedback appears below Password' }).toBe(true);
  306 |     await expect(page.getByRole('dialog').or(page.getByRole('alertdialog')).filter({ visible: true })).toHaveCount(0);
  307 |     expect(nativeDialogs, 'Unexpected browser dialogs').toBe(0);
  308 |     await expect(page).toHaveURL(home);
  309 |     await expect(submit(page)).toBeVisible();
  310 |   } finally {
  311 |     page.off('request', onRequest);
  312 |     page.off('response', onResponse);
  313 |     page.off('dialog', onDialog);
  314 |   }
  315 | });
  316 | 
  317 | for (const item of destinations) {
  318 |   test('SCA-LOGIN-' + item.id + ' opens ' + item.path, async ({ page }) => {
  319 |     const url = new URL(item.path, home).href;
  320 |     const [response] = await Promise.all([
  321 |       page.waitForResponse(r => r.url() === url && r.request().isNavigationRequest()
  322 |         && r.request().frame() === page.mainFrame()),
  323 |       link(page, item.name).click(),
  324 |     ]);
  325 |     expect(response.status()).toBe(200);
  326 |     await expect(page).toHaveURL(url);
  327 |     await expect(page.getByPlaceholder(item.field, { exact: true })).toBeVisible();
  328 |   });
  329 | }
  330 | 
  331 | test('SCA-LOGIN-12 password has the correct accessible name', async ({ page }) => {
> 332 |   await expect(password(page)).toHaveAccessibleName('Password');
      |                                ^ Error: expect(locator).toHaveAccessibleName(expected) failed
  333 | });
  334 | 
  335 | const sellerAccount = (page: Page) => page.getByText('Seller Account', { exact: true }).filter({ visible: true });
  336 | const wrongPasswordDialog = (page: Page) => page.getByRole('dialog', { name: 'Incorrect Password', exact: true });
  337 | 
  338 | async function submitConfiguredAccount(page: Page, useEnter = false) {
  339 |   const { user, pass } = stagingCredentials();
  340 |   await fillCredential(username(page), user);
  341 |   await fillCredential(password(page), pass);
  342 |   let requests = 0;
  343 |   const countSignIn = (request: Request) => { if (isSignIn(request)) requests++; };
  344 |   page.on('request', countSignIn);
  345 |   try {
  346 |     const { httpStatus, body } = await captureAuthResponse(page, signInPath,
  347 |       () => useEnter ? password(page).press('Enter') : submit(page).click(), authResult);
  348 |     expect(httpStatus, 'Sign-in HTTP status').toBe(200);
  349 |     expect(body.status, 'Sign-in business status from the upstream JSON').toBe(200);
  350 |     await expect(page).toHaveURL(new URL('/account_selection', home).href);
  351 |     await expect(page.getByText('My Accounts', { exact: true }).filter({ visible: true })).toBeVisible();
  352 |     await expect(sellerAccount(page)).toBeVisible();
  353 |     await expect(dialog(page).or(wrongPasswordDialog(page))).toBeHidden();
  354 |     expect(requests, 'Sign-in POST count through account selection').toBe(1);
  355 |     await test.info().attach('Sign-in response and account selection checks', {
  356 |       body: JSON.stringify({ method: 'POST', path: signInPath,
  357 |         httpStatus, loginStatus: body.status, signInPosts: requests,
  358 |         destination: new URL(page.url()).pathname }, null, 2),
  359 |       contentType: 'application/json',
  360 |     });
  361 |   } finally {
  362 |     page.off('request', countSignIn);
  363 |   }
  364 | }
  365 | 
  366 | test('SCA-LOGIN-13 configured credentials sign in by clicking Log in', async ({ page }) => {
  367 |   await submitConfiguredAccount(page);
  368 | });
  369 | 
  370 | test('SCA-LOGIN-14 recognized username with a wrong password shows retry guidance', async ({ page }) => {
  371 |   const { user, pass } = stagingCredentials();
  372 |   await fillCredential(username(page), user);
  373 |   await password(page).fill(pass === invalidPassword ? invalidPassword + '-alternative' : invalidPassword);
  374 | 
  375 |   const [response] = await Promise.all([
  376 |     page.waitForResponse(r => isSignIn(r.request())),
  377 |     submit(page).click(),
  378 |   ]);
  379 |   expect(response.status()).toBe(200);
  380 |   const result = await authResult(response);
  381 |   test.skip(result.status === 404, 'Blocked: staging did not recognize SCA_USERNAME.');
  382 |   expect(result.status).toBe(402);
  383 |   expect(result.incorrectPassword, 'Exact incorrect-password API message').toBe(true);
  384 | 
  385 |   const popup = wrongPasswordDialog(page);
  386 |   await expect(popup).toBeVisible();
  387 |   await expect(popup).toContainText('Please try again.');
  388 |   await popup.getByRole('button', { name: 'OK', exact: true }).click();
  389 |   await expect(popup).toBeHidden();
  390 |   await expect(page).toHaveURL(home);
  391 |   await expect(submit(page)).toBeVisible();
  392 | });
  393 | 
  394 | test('SCA-LOGIN-15 sign-out confirmation ends the session and protects the dashboard', async ({ page }) => {
  395 |   await submitConfiguredAccount(page);
  396 |   const dashboardUrl = new URL('/dashboard', home).href;
  397 |   const dashboard = page.locator('#DashboardSpan');
  398 |   await sellerAccount(page).click();
  399 |   await expect(page).toHaveURL(dashboardUrl);
  400 |   await expect(dashboard).toBeVisible();
  401 |   await page.waitForFunction(() => {
  402 |     const caret = document.querySelector('#User .ArrowSetting');
  403 |     const app = window as typeof window & {
  404 |       jQuery?: { _data: (element: Element, key: string) => { click?: unknown[] } | undefined };
  405 |     };
  406 |     return caret && Boolean(app.jQuery?._data(caret, 'events')?.click?.length);
  407 |   }, undefined, { timeout: 60_000 });
  408 | 
  409 |   const caret = page.locator('#User .ArrowSetting');
  410 |   const signOut = page.locator('#Settings .SignOut_top');
  411 |   const confirmation = page.getByRole('dialog').filter({ hasText: 'Are you sure you want to log out?' });
  412 |   let requests = 0;
  413 |   const countSignOut = (request: Request) => { if (isAuthPost(request, signOutPath)) requests++; };
  414 |   page.on('request', countSignOut);
  415 |   try {
  416 |     await caret.click();
  417 |     await expect(signOut).toHaveText('Sign out');
  418 |     await signOut.click();
  419 |     await expect(confirmation).toBeVisible();
  420 |     await confirmation.getByRole('button', { name: 'Cancel', exact: true }).click();
  421 |     await expect(confirmation).toBeHidden();
  422 |     await expect(dashboard).toBeVisible();
  423 |     await expect(page).toHaveURL(dashboardUrl);
  424 |     const cancelledPosts = requests;
  425 |     expect(cancelledPosts, 'Sign-out POST count through Cancel').toBe(0);
  426 | 
  427 |     if (!(await signOut.isVisible())) await caret.click();
  428 |     await signOut.click();
  429 |     await expect(confirmation).toBeVisible();
  430 |     const { httpStatus, body } = await captureAuthResponse(page, signOutPath,
  431 |       () => confirmation.getByRole('button', { name: 'Sign Out', exact: true }).click(),
  432 |       response => authResponseJson(response, 'Sign-out'));
```