# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-06 actual API rejects duplicate username
- Location: tests/sca/seller/worker/worker.spec.ts:524:3

# Error details

```
Error: Worker List response did not expose a numeric seller ID.
```

# Page snapshot

```yaml
- generic [ref=f4e1]:
  - generic [ref=f4e2]:
    - generic [ref=f4e3]:
      - generic [ref=f4e4]:
        - list [ref=f4e6]:
          - listitem [ref=f4e7]:
            - generic [ref=f4e8]: 
          - listitem [ref=f4e10]:
            - link [ref=f4e11] [cursor=pointer]:
              - /url: /
        - generic [ref=f4e13] [cursor=pointer]: Click for More Quick Links
      - generic [ref=f4e14]:
        - generic [ref=f4e15]:
          - generic [ref=f4e16]: "Platinum: $ ( ) | Palladium: $ ( ) | Rhodium: $ ( )"
          - generic [ref=f4e20]: Click Here for Previous Prices
        - list [ref=f4e22]:
          - listitem [ref=f4e23]:
            - link [ref=f4e24] [cursor=pointer]:
              - /url: /dashboard
          - listitem [ref=f4e26]: QA-Jomar
          - listitem [ref=f4e27]:
            - generic [ref=f4e28]: 
    - generic [ref=f4e30]:
      - list [ref=f4e32]:
        - listitem [ref=f4e33] [cursor=pointer]:
          - link "Dashboard" [ref=f4e34]:
            - /url: /dashboard
        - listitem [ref=f4e39] [cursor=pointer]:
          - link "Marketplace" [ref=f4e40]:
            - /url: /mp/marketplace
        - listitem [ref=f4e45] [cursor=pointer]:
          - link "Create a LOT" [ref=f4e46]:
            - /url: /create_lot
        - listitem [ref=f4e51] [cursor=pointer]:
          - link "View My LOTS" [ref=f4e52]:
            - /url: /edit_lot
        - listitem [ref=f4e57] [cursor=pointer]:
          - generic [ref=f4e58]: LOT Documents
        - listitem [ref=f4e63] [cursor=pointer]:
          - link "View Buyer Bids" [ref=f4e64]:
            - /url: /bids
        - listitem [ref=f4e69] [cursor=pointer]:
          - generic [ref=f4e70]: View Specific Box#
        - listitem [ref=f4e75] [cursor=pointer]:
          - generic [ref=f4e76]: View Boxes
        - listitem
        - listitem [ref=f4e84] [cursor=pointer]:
          - generic [ref=f4e85]: Box Audit
        - listitem [ref=f4e90] [cursor=pointer]:
          - generic [ref=f4e91]: Create a Box
        - listitem [ref=f4e96] [cursor=pointer]:
          - generic [ref=f4e97]: Delete a Unit/Box
        - listitem [ref=f4e102] [cursor=pointer]:
          - generic [ref=f4e103]: Seller Reports
        - listitem
        - listitem [ref=f4e111] [cursor=pointer]:
          - generic [ref=f4e112]: Recent Comments
        - listitem [ref=f4e117] [cursor=pointer]:
          - link "Add/Edit Yard Info" [ref=f4e118]:
            - /url: /edit_yard
        - listitem [ref=f4e123] [cursor=pointer]:
          - link "Edit Workers" [ref=f4e124]:
            - /url: /edit_worker
        - listitem [ref=f4e129] [cursor=pointer]:
          - generic [ref=f4e130]: Sign Out
      - generic [ref=f4e135]:
        - generic [ref=f4e136]:
          - generic [ref=f4e137]:
            - text: Add Worker Info
            - button "Clear" [ref=f4e138] [cursor=pointer]
            - button "Save Worker Info" [ref=f4e139] [cursor=pointer]
          - generic [ref=f4e141]:
            - list [ref=f4e143]:
              - listitem [ref=f4e144]: Last Name
              - listitem [ref=f4e145]: First Name
              - listitem [ref=f4e146]: User Name
              - listitem [ref=f4e147]: Email
              - listitem [ref=f4e148]: Password
              - listitem [ref=f4e149]: Mobile Number
            - list [ref=f4e151]:
              - listitem [ref=f4e152]:
                - textbox "Last Name" [ref=f4e153]
              - listitem [ref=f4e154]:
                - textbox "First Name" [ref=f4e155]
              - listitem [ref=f4e156]:
                - textbox "User Name" [ref=f4e157]: QA-Jomar-
              - listitem [ref=f4e158]:
                - textbox "E-mail Address" [ref=f4e159]
              - listitem [ref=f4e160]:
                - textbox "Password" [active] [ref=f4e161]
              - listitem [ref=f4e162]:
                - textbox "Mobile Number" [ref=f4e163]
        - generic [ref=f4e164]:
          - list:
            - listitem [ref=f4e165]: S 33 © 2026 ScrapCATapp
  - text:     
```

# Test source

```ts
  228 |     const username = (await cells.nth(3).innerText()).trim();
  229 |     const email = (await cells.nth(4).innerText()).trim();
  230 |     if (/^QA-Jomar-.+/.test(username) && username.length <= 40) return { username, email };
  231 |   }
  232 |   throw new Error('No existing synthetic QA Worker with a valid username suffix was found.');
  233 | }
  234 | 
  235 | async function fillSaveForm(page: Page, data: SaveData, username?: string, email?: string,
  236 |   leaveInitialUsername = false) {
  237 |   const userField = page.getByPlaceholder('User Name');
  238 |   const fullUsername = username ?? (await userField.inputValue()) + data.usernameSuffix;
  239 |   await page.getByPlaceholder('Last Name').fill(data.lastName);
  240 |   await page.getByPlaceholder('First Name').fill(data.firstName);
  241 |   if (!leaveInitialUsername) await userField.fill(fullUsername);
  242 |   await page.getByPlaceholder('E-mail Address').fill(email ?? data.email);
  243 |   await page.getByPlaceholder('Mobile Number').fill(data.mobile);
  244 |   await fillCredential(page.getByPlaceholder('Password'), data.password);
  245 |   return fullUsername;
  246 | }
  247 | 
  248 | async function clearSavePassword(page: Page) {
  249 |   const field = page.getByPlaceholder('Password');
  250 |   if (await field.count()) await field.fill('').catch(() => {});
  251 | }
  252 | 
  253 | async function saveWithCapture(page: Page, data: SaveData, username: string, email: string) {
  254 |   let resolveCapture!: (value: SaveCapture) => void;
  255 |   let rejectCapture!: (reason: Error) => void;
  256 |   const captured = new Promise<SaveCapture>((resolve, reject) => {
  257 |     resolveCapture = resolve;
  258 |     rejectCapture = reject;
  259 |   });
  260 |   const handler = async (route: Route) => {
  261 |     try {
  262 |       const request = route.request();
  263 |       const payload = request.postDataJSON() as Record<string, unknown>;
  264 |       const response = await route.fetch();
  265 |       const rawBody = await response.json() as Record<string, unknown>;
  266 |       await route.fulfill({ response });
  267 |       resolveCapture({
  268 |         source: 'actual',
  269 |         method: request.method(),
  270 |         path: new URL(request.url()).pathname,
  271 |         requestKeys: Object.keys(payload).sort(),
  272 |         mapping: {
  273 |           sellerIdPresent: Boolean(payload.seller_id),
  274 |           lastNameMatches: payload.last_name === data.lastName,
  275 |           firstNameMatches: payload.first_name === data.firstName,
  276 |           usernameMatches: payload.username === username,
  277 |           emailMatches: payload.email === email,
  278 |           mobileMatches: String(payload.mobile_number ?? '').replace(/\D/g, '') === data.mobile,
  279 |           passwordMatches: payload.password === data.password,
  280 |         },
  281 |         httpStatus: response.status(),
  282 |         body: { Message: rawBody.Message, Result: rawBody.Result },
  283 |       });
  284 |     } catch (error) {
  285 |       rejectCapture(error as Error);
  286 |       await route.continue().catch(() => {});
  287 |     }
  288 |   };
  289 |   await page.route('**/api/v2/add-worker', handler);
  290 |   let requestSeen = false;
  291 |   const onRequest = (request: Request) => {
  292 |     if (request.method() === 'POST' && new URL(request.url()).pathname === workerSavePath) {
  293 |       requestSeen = true;
  294 |     }
  295 |   };
  296 |   page.on('request', onRequest);
  297 |   try {
  298 |     await page.getByRole('button', { name: 'Save Worker Info' }).click();
  299 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  300 |     await Promise.race([
  301 |       captured,
  302 |       dialog.waitFor({ state: 'visible' }),
  303 |     ]);
  304 |     if (!requestSeen) {
  305 |       const message = await dialog.innerText();
  306 |       throw new Error('Worker Save stopped before POST; UI feedback: '
  307 |         + message.split('\n').slice(0, 3).join(' | '));
  308 |     }
  309 |     return await captured;
  310 |   } finally {
  311 |     page.off('request', onRequest);
  312 |     await page.unroute('**/api/v2/add-worker', handler);
  313 |   }
  314 | }
  315 | 
  316 | async function attachSaveResult(info: TestInfo, capture: SaveCapture, outcome: Record<string, unknown>) {
  317 |   await info.attach('worker-save-result.json', {
  318 |     body: Buffer.from(JSON.stringify({ ...capture, ...outcome }, null, 2)),
  319 |     contentType: 'application/json',
  320 |   });
  321 | }
  322 | 
  323 | async function postDuplicateToApi(page: Page, listResponse: Response, data: SaveData,
  324 |   username: string, email: string): Promise<SaveCapture> {
  325 |   const parts = new URL(listResponse.url()).pathname.split('/').filter(Boolean);
  326 |   const sellerId = parts[parts.indexOf('list_of_worker') + 1];
  327 |   if (!sellerId || !/^\d+$/.test(sellerId))
> 328 |     throw new Error('Worker List response did not expose a numeric seller ID.');
      |           ^ Error: Worker List response did not expose a numeric seller ID.
  329 |   const observedHeaders = await listResponse.request().allHeaders();
  330 |   const authHeaders: Record<string, string> = {};
  331 |   for (const name of ['authorization', 'x-api-key', 'x-auth-token', 'origin', 'referer']) {
  332 |     if (observedHeaders[name]) authHeaders[name] = observedHeaders[name];
  333 |   }
  334 |   const payload = {
  335 |     seller_id: sellerId,
  336 |     last_name: data.lastName,
  337 |     first_name: data.firstName,
  338 |     username,
  339 |     email,
  340 |     mobile_number: data.mobile,
  341 |     password: data.password,
  342 |   };
  343 |   const response = await page.context().request.post(
  344 |     'https://scaapi-docker-staging-rpnlb.scrapcatapp.com' + workerSavePath,
  345 |     { data: payload, headers: authHeaders, failOnStatusCode: false },
  346 |   );
  347 |   const rawBody = await response.json() as Record<string, unknown>;
  348 |   return {
  349 |     source: 'actual', method: 'POST', path: workerSavePath,
  350 |     requestKeys: Object.keys(payload).sort(),
  351 |     mapping: {
  352 |       sellerIdPresent: Boolean(sellerId),
  353 |       lastNameMatches: true, firstNameMatches: true, usernameMatches: true,
  354 |       emailMatches: true, mobileMatches: true, passwordMatches: true,
  355 |     },
  356 |     httpStatus: response.status(),
  357 |     body: { Message: rawBody.Message, Result: rawBody.Result },
  358 |   };
  359 | }
  360 | 
  361 | async function saveWithMockedResponse(page: Page, data: SaveData, username: string,
  362 |   body: { Message: number; Result: string }): Promise<SaveCapture> {
  363 |   let capture: SaveCapture | undefined;
  364 |   const handler = async (route: Route) => {
  365 |     const request = route.request();
  366 |     const payload = request.postDataJSON() as Record<string, unknown>;
  367 |     capture = {
  368 |       source: 'mocked', method: request.method(), path: new URL(request.url()).pathname,
  369 |       requestKeys: Object.keys(payload).sort(),
  370 |       mapping: {
  371 |         sellerIdPresent: Boolean(payload.seller_id),
  372 |         lastNameMatches: payload.last_name === data.lastName,
  373 |         firstNameMatches: payload.first_name === data.firstName,
  374 |         usernameMatches: payload.username === username,
  375 |         emailMatches: payload.email === data.email,
  376 |         mobileMatches: String(payload.mobile_number ?? '').replace(/\D/g, '') === data.mobile,
  377 |         passwordMatches: payload.password === data.password,
  378 |       },
  379 |       httpStatus: 200, body,
  380 |     };
  381 |     await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  382 |   };
  383 |   await page.route('**/api/v2/add-worker', handler);
  384 |   try {
  385 |     await page.getByRole('button', { name: 'Save Worker Info' }).click();
  386 |     await expect(page.getByRole('dialog', { name: 'ERROR!' })).toBeVisible();
  387 |     if (!capture) throw new Error('UI did not send the mocked Worker Save request.');
  388 |     return capture;
  389 |   } finally {
  390 |     await page.unroute('**/api/v2/add-worker', handler);
  391 |   }
  392 | }
  393 | 
  394 | async function enterRecordedOrder(page: Page, data: WorkerData) {
  395 |   const last = page.getByPlaceholder('Last Name');
  396 |   const first = page.getByPlaceholder('First Name');
  397 |   const username = page.getByPlaceholder('User Name');
  398 |   const email = page.getByPlaceholder('E-mail Address');
  399 |   const password = page.getByPlaceholder('Password');
  400 |   const mobile = page.getByPlaceholder('Mobile Number');
  401 |   const prefix = await username.inputValue();
  402 |   const fullUsername = prefix + data.usernameSuffix;
  403 | 
  404 |   await last.fill(data.lastName);
  405 |   await first.fill(data.firstName);
  406 |   await username.fill(fullUsername);
  407 |   await email.fill(data.email);
  408 |   await email.press('Tab');
  409 |   await expect(password).toBeFocused();
  410 |   await password.fill(data.demoPassword);
  411 |   await mobile.click();
  412 |   await last.fill(data.editedLastName);
  413 |   await first.fill(data.editedFirstName);
  414 |   return { prefix, fullUsername };
  415 | }
  416 | 
  417 | test('SCA-WORKER-01 current worker list loads for the seller', async ({ page }, info) => {
  418 |   // Arrange/Act: register the list response before opening Edit Workers.
  419 |   const response = await openWorkerList(page);
  420 |   // Assert: navigation and the visible list structure are present.
  421 |   await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  422 |   for (const heading of ['Last Name', 'First Name', 'User Name', 'Email', 'Mobile Number', 'Action']) {
  423 |     await expect(page.getByText(heading, { exact: true }).first()).toBeVisible();
  424 |   }
  425 |   await expect(page.getByRole('button', { name: 'Add Worker' })).toBeVisible();
  426 |   await expect(page.getByRole('button', { name: 'View Deactivated Accounts' })).toBeVisible();
  427 |   const rows = await page.getByRole('link', { name: 'Edit Account' }).count();
  428 |   await info.attach('worker-list-summary.json', {
```