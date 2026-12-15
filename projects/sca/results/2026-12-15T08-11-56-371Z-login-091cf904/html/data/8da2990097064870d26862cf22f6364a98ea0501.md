# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SCA-LOGIN-08 whitespace-only fields show actionable feedback
- Location: tests/sca/login/login.spec.ts:247:1

# Error details

```
Error: Whitespace-only credentials show combined required-field feedback

expect(locator).toHaveText(expected) failed

Locator:  locator('#logRes')
Expected: "Username & Password Required!"
Received: ""
Timeout:  60000ms

Call log:
  - Whitespace-only credentials show combined required-field feedback locator('#logRes') with timeout 60000ms
  - waiting for locator('#logRes')
    122 × locator resolved to <div id="logRes" class="col-12 p-0 m-0"></div>
        - unexpected value ""

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e10]:
    - generic [ref=e11]:
      - paragraph [ref=e12]: We Do NOT Buy. We Do NOT Sell.
      - generic [ref=e13]:
        - paragraph [ref=e14]: The Premier Online Auction Marketplace
        - paragraph [ref=e15]: for Scrap Catalytic Converter Sales
    - generic [ref=e16]:
      - link [ref=e17] [cursor=pointer]:
        - /url: what_is_sca
        - button "See How ScrapCATapp Works!" [ref=e18]:
          - generic [ref=e21]:
            - generic [ref=e22]: See How
            - generic [ref=e23]: ScrapCATapp Works!
      - link [ref=e24] [cursor=pointer]:
        - /url: what_is_sca_price_index
        - button "What is the ScrapCATapp Index?" [ref=e25]:
          - generic [ref=e28]:
            - generic [ref=e29]: What is the
            - generic [ref=e30]: ScrapCATapp Index?
    - generic [ref=e31]:
      - link [ref=e32] [cursor=pointer]:
        - /url: learn_about_us
        - button "Learn more about ScrapCATapp.com" [ref=e33]:
          - generic [ref=e36]:
            - generic [ref=e37]: Learn more about
            - generic [ref=e38]: ScrapCATapp.com
      - link [ref=e39] [cursor=pointer]:
        - /url: signup
        - button "Sign-Up for a New Account" [ref=e40]:
          - generic [ref=e43]:
            - generic [ref=e44]: Sign-Up for a
            - generic [ref=e45]: New Account
    - generic [ref=e47]:
      - generic [ref=e48]:
        - generic [ref=e49]:
          - generic [ref=e50]: 
          - generic [ref=e52]: 
        - generic [ref=e54]:
          - generic [ref=e55]: PLATINUM
          - generic [ref=e56]: $1,279
          - generic [ref=e57]: (+0)
      - generic [ref=e58]:
        - generic [ref=e59]:
          - generic [ref=e60]: 
          - generic [ref=e62]: 
        - generic [ref=e64]:
          - generic [ref=e65]: PALLADIUM
          - generic [ref=e66]: $869
          - generic [ref=e67]: (+0)
      - generic [ref=e68]:
        - generic [ref=e69]:
          - generic [ref=e70]: 
          - generic [ref=e72]: 
        - generic [ref=e74]:
          - generic [ref=e75]: RHODIUM
          - generic [ref=e76]: $7,950
          - generic [ref=e77]: (+0)
    - generic [ref=e78]:
      - heading "ScrapCATapp Marketplace Sales to Date" [level=5] [ref=e79]
      - paragraph [ref=e80]: $**,***,***
      - text: SINCE 2017
  - generic [ref=e81]:
    - img "Auctions Work!" [ref=e86]
    - generic [ref=e87]:
      - generic [ref=e88]:
        - link "Forgot Username/Password?" [ref=e90] [cursor=pointer]:
          - /url: forgot_password
        - generic [ref=e91]:
          - text: Not Registered Yet?
          - link "Sign up here!" [ref=e93] [cursor=pointer]:
            - /url: signup
      - generic [ref=e94]:
        - generic [ref=e95]:
          - generic [ref=e96]:
            - generic [ref=e97]: 
            - textbox "Username" [ref=e100]
          - generic [ref=e101]:
            - generic [ref=e102]: 
            - textbox "UserPasswordname" [ref=e105]:
              - /placeholder: Password
        - generic [ref=e106]:
          - link "Contact Us" [ref=e107] [cursor=pointer]:
            - /url: contact-us
          - button "Log in " [active] [ref=e111] [cursor=pointer]:
            - text: Log in
            - generic [ref=e112]: 
  - text: Auctions Work!
```

# Test source

```ts
  200 |         return Boolean(field && message && message.y >= field.y + field.height);
  201 |       }, { message: 'Required-field feedback appears below Password' }).toBe(true);
  202 |       await expect(page.getByRole('dialog')).toBeHidden();
  203 |       await expect(page).toHaveURL(home);
  204 |       await expect(submit(page)).toBeVisible();
  205 |       expect(requests).toHaveLength(0);
  206 |     } finally {
  207 |       page.off('request', record);
  208 |     }
  209 |   });
  210 | }
  211 | 
  212 | async function submitUnknownUser(page: Page, value: string) {
  213 |   await username(page).fill(value);
  214 |   await password(page).fill(invalidPassword);
  215 |   const [response] = await Promise.all([
  216 |     page.waitForResponse(r => isSignIn(r.request())),
  217 |     submit(page).click(),
  218 |   ]);
  219 |   expect(response.status()).toBe(200);
  220 |   const result = await authResult(response);
  221 |   expect(result.status).toBe(404);
  222 |   expect(result.incorrectUser, 'Exact unknown-user API message').toBe(true);
  223 |   const popup = dialog(page);
  224 |   await expect(popup).toBeVisible();
  225 |   await expect(popup).toContainText(unknownMessage);
  226 |   await expect(popup.getByRole('button', { name: 'OK', exact: true })).toBeVisible();
  227 |   await expect(page).toHaveURL(home);
  228 | }
  229 | 
  230 | test('SCA-LOGIN-05 rejects an unknown username', async ({ page }) => {
  231 |   await submitUnknownUser(page, invalidUsername);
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
> 300 |       .toHaveText(combinedFeedback);
      |        ^ Error: Whitespace-only credentials show combined required-field feedback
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
  332 |   await expect(password(page)).toHaveAccessibleName('Password');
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
```