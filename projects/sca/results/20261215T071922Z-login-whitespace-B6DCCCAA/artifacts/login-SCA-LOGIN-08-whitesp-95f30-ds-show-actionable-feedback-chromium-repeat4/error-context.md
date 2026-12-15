# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SCA-LOGIN-08 whitespace-only fields show actionable feedback
- Location: tests/sca/login/login.spec.ts:201:1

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
    123 × locator resolved to <div id="logRes" class="col-12 p-0 m-0"></div>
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
        - generic: 
        - generic [ref=e51]:
          - generic [ref=e52]: PLATINUM
          - generic [ref=e53]: $1,279
          - generic [ref=e54]: (-25)
      - generic [ref=e55]:
        - generic: 
        - generic [ref=e58]:
          - generic [ref=e59]: PALLADIUM
          - generic [ref=e60]: $869
          - generic [ref=e61]: (-29)
      - generic [ref=e62]:
        - generic [ref=e63]:
          - generic [ref=e64]: 
          - generic [ref=e66]: 
        - generic [ref=e68]:
          - generic [ref=e69]: RHODIUM
          - generic [ref=e70]: $7,950
          - generic [ref=e71]: (+0)
    - generic [ref=e72]:
      - heading "ScrapCATapp Marketplace Sales to Date" [level=5] [ref=e73]
      - paragraph [ref=e74]: $**,***,***
      - text: SINCE 2017
  - generic [ref=e75]:
    - img "Auctions Work!" [ref=e80]
    - generic [ref=e81]:
      - generic [ref=e82]:
        - link "Forgot Username/Password?" [ref=e84] [cursor=pointer]:
          - /url: forgot_password
        - generic [ref=e85]:
          - text: Not Registered Yet?
          - link "Sign up here!" [ref=e87] [cursor=pointer]:
            - /url: signup
      - generic [ref=e88]:
        - generic [ref=e89]:
          - generic [ref=e90]:
            - generic [ref=e91]: 
            - textbox "Username" [ref=e94]
          - generic [ref=e95]:
            - generic [ref=e96]: 
            - textbox "UserPasswordname" [ref=e99]:
              - /placeholder: Password
        - generic [ref=e100]:
          - link "Contact Us" [ref=e101] [cursor=pointer]:
            - /url: contact-us
          - button "Log in " [active] [ref=e105] [cursor=pointer]:
            - text: Log in
            - generic [ref=e106]: 
```

# Test source

```ts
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
  202 |   const whitespace = '   ';
  203 |   await username(page).fill(whitespace);
  204 |   await password(page).fill(whitespace);
  205 |   await expect(username(page)).toHaveValue(whitespace);
  206 |   await expect(password(page)).toHaveValue(whitespace);
  207 | 
  208 |   const requests: Request[] = [];
  209 |   const responses: Response[] = [];
  210 |   let nativeDialogs = 0;
  211 |   const onRequest = (r: Request) => { if (isSignIn(r)) requests.push(r); };
  212 |   const onResponse = (r: Response) => { if (isSignIn(r.request())) responses.push(r); };
  213 |   const onDialog = async (dialog: Dialog) => {
  214 |     nativeDialogs++;
  215 |     await dialog.dismiss();
  216 |   };
  217 |   page.on('request', onRequest);
  218 |   page.on('response', onResponse);
  219 |   page.on('dialog', onDialog);
  220 |   try {
  221 |     await submit(page).click();
  222 |     await expect.poll(async () => responses.length > 0
  223 |       || (await inline(page).isVisible() && Boolean((await inline(page).innerText()).trim())),
  224 |     { message: 'Submission produces field feedback or a sign-in response' }).toBe(true);
  225 |     await expect.poll(() => responses.length - requests.length, {
  226 |       message: 'Each sign-in request received a response',
  227 |     }).toBe(0);
  228 | 
  229 |     for (const response of responses) {
  230 |       const payload = response.request().postDataJSON();
  231 |       const body = await response.json().catch(() => null);
  232 |       const evidence = {
  233 |         httpStatus: response.status(),
  234 |         usernameSentAsSpaces: payload?.username === whitespace,
  235 |         passwordSentAsSpaces: payload?.password === whitespace,
  236 |         username: Array.isArray(body?.username) && body.username.includes('The username field is required.'),
  237 |         password: Array.isArray(body?.password) && body.password.includes('The password field is required.'),
  238 |       };
  239 |       await test.info().attach('Whitespace sign-in response checks', {
  240 |         body: JSON.stringify(evidence, null, 2),
  241 |         contentType: 'application/json',
  242 |       });
  243 |       expect(evidence, 'Submitted spaces and API field validation').toEqual({
  244 |         httpStatus: 422,
  245 |         usernameSentAsSpaces: true,
  246 |         passwordSentAsSpaces: true,
  247 |         username: true,
  248 |         password: true,
  249 |       });
  250 |     }
  251 | 
  252 |     const message = inline(page);
  253 |     await expect.soft(message, 'Whitespace-only credentials show combined required-field feedback')
> 254 |       .toHaveText(combinedFeedback);
      |        ^ Error: Whitespace-only credentials show combined required-field feedback
  255 |     await expect.soft(message).toBeVisible();
  256 |     await expect.poll(async () => {
  257 |       const [field, feedback] = await Promise.all([password(page).boundingBox(), message.boundingBox()]);
  258 |       return Boolean(field && feedback && feedback.y >= field.y + field.height);
  259 |     }, { message: 'Required-field feedback appears below Password' }).toBe(true);
  260 |     await expect(page.getByRole('dialog').or(page.getByRole('alertdialog')).filter({ visible: true })).toHaveCount(0);
  261 |     expect(nativeDialogs, 'Unexpected browser dialogs').toBe(0);
  262 |     await expect(page).toHaveURL(home);
  263 |     await expect(submit(page)).toBeVisible();
  264 |   } finally {
  265 |     page.off('request', onRequest);
  266 |     page.off('response', onResponse);
  267 |     page.off('dialog', onDialog);
  268 |   }
  269 | });
  270 | 
  271 | for (const item of destinations) {
  272 |   test('SCA-LOGIN-' + item.id + ' opens ' + item.path, async ({ page }) => {
  273 |     const url = new URL(item.path, home).href;
  274 |     const [response] = await Promise.all([
  275 |       page.waitForResponse(r => r.url() === url && r.request().isNavigationRequest()
  276 |         && r.request().frame() === page.mainFrame()),
  277 |       link(page, item.name).click(),
  278 |     ]);
  279 |     expect(response.status()).toBe(200);
  280 |     await expect(page).toHaveURL(url);
  281 |     await expect(page.getByPlaceholder(item.field, { exact: true })).toBeVisible();
  282 |   });
  283 | }
  284 | 
  285 | test('SCA-LOGIN-12 password has the correct accessible name', async ({ page }) => {
  286 |   await expect(password(page)).toHaveAccessibleName('Password');
  287 | });
  288 | 
  289 | const sellerAccount = (page: Page) => page.getByText('Seller Account', { exact: true }).filter({ visible: true });
  290 | const wrongPasswordDialog = (page: Page) => page.getByRole('dialog', { name: 'Incorrect Password', exact: true });
  291 | 
  292 | async function submitConfiguredAccount(page: Page, useEnter = false) {
  293 |   const { user, pass } = stagingCredentials();
  294 |   await fillCredential(username(page), user);
  295 |   await fillCredential(password(page), pass);
  296 |   let requests = 0;
  297 |   const countSignIn = (request: Request) => { if (isSignIn(request)) requests++; };
  298 |   page.on('request', countSignIn);
  299 |   try {
  300 |     const [response] = await Promise.all([
  301 |       page.waitForResponse(r => isSignIn(r.request())),
  302 |       useEnter ? password(page).press('Enter') : submit(page).click(),
  303 |     ]);
  304 |     expect(response.status(), 'Sign-in HTTP status').toBe(200);
  305 |     if (!useEnter) {
  306 |       const { status } = await authResult(response);
  307 |       test.skip(status === 402 || status === 404, 'Blocked: staging rejected the configured sign-in credentials.');
  308 |       expect(status, 'Sign-in business status').toBe(200);
  309 |     }
  310 |     const denied = dialog(page).or(wrongPasswordDialog(page));
  311 |     await expect(sellerAccount(page).or(denied).first()).toBeVisible();
  312 |     test.skip(await dialog(page).isVisible() || await wrongPasswordDialog(page).isVisible(),
  313 |       'Blocked: staging did not establish a session for the configured account.');
  314 |     await expect(page).toHaveURL(new URL('/account_selection', home).href);
  315 |     await expect(sellerAccount(page)).toBeVisible();
  316 |     expect(requests, 'Sign-in POST count through account selection').toBe(1);
  317 |   } finally {
  318 |     page.off('request', countSignIn);
  319 |   }
  320 | }
  321 | 
  322 | test('SCA-LOGIN-13 configured credentials sign in by clicking Log in', async ({ page }) => {
  323 |   await submitConfiguredAccount(page);
  324 | });
  325 | 
  326 | test('SCA-LOGIN-14 recognized username with a wrong password shows retry guidance', async ({ page }) => {
  327 |   const { user, pass } = stagingCredentials();
  328 |   await fillCredential(username(page), user);
  329 |   await password(page).fill(pass === invalidPassword ? invalidPassword + '-alternative' : invalidPassword);
  330 | 
  331 |   const [response] = await Promise.all([
  332 |     page.waitForResponse(r => isSignIn(r.request())),
  333 |     submit(page).click(),
  334 |   ]);
  335 |   expect(response.status()).toBe(200);
  336 |   const result = await authResult(response);
  337 |   test.skip(result.status === 404, 'Blocked: staging did not recognize SCA_USERNAME.');
  338 |   expect(result.status).toBe(402);
  339 |   expect(result.incorrectPassword, 'Exact incorrect-password API message').toBe(true);
  340 | 
  341 |   const popup = wrongPasswordDialog(page);
  342 |   await expect(popup).toBeVisible();
  343 |   await expect(popup).toContainText('Please try again.');
  344 |   await popup.getByRole('button', { name: 'OK', exact: true }).click();
  345 |   await expect(popup).toBeHidden();
  346 |   await expect(page).toHaveURL(home);
  347 |   await expect(submit(page)).toBeVisible();
  348 | });
  349 | 
  350 | test('SCA-LOGIN-15 sign-out confirmation ends the session and protects the dashboard', async ({ page }) => {
  351 |   await submitConfiguredAccount(page);
  352 |   const dashboardUrl = new URL('/dashboard', home).href;
  353 |   const dashboard = page.locator('#DashboardSpan');
  354 |   await sellerAccount(page).click();
```