# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-06 rejects a duplicate QA username
- Location: tests/sca/seller/worker/worker.spec.ts:445:1

# Error details

```
Error: Worker Save stopped before POST; UI feedback: ERROR! | Username Invalid! | Back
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
          - generic [ref=f4e16]: "Platinum: $1,326 ( +55 ) | Palladium: $909 ( +56 ) | Rhodium: $7,950 ( +0 )"
          - generic [ref=f4e17]: Click Here for Previous Prices
        - list [ref=f4e19]:
          - listitem [ref=f4e20]:
            - link [ref=f4e21] [cursor=pointer]:
              - /url: /dashboard
          - listitem [ref=f4e23]: QA-Jomar
          - listitem [ref=f4e24]:
            - generic [ref=f4e25]: 
    - generic [ref=f4e27]:
      - list [ref=f4e29]:
        - listitem [ref=f4e30] [cursor=pointer]:
          - link "Dashboard" [ref=f4e31]:
            - /url: /dashboard
        - listitem [ref=f4e36] [cursor=pointer]:
          - link "Marketplace" [ref=f4e37]:
            - /url: /mp/marketplace
        - listitem [ref=f4e42] [cursor=pointer]:
          - link "Create a LOT" [ref=f4e43]:
            - /url: /create_lot
        - listitem [ref=f4e48] [cursor=pointer]:
          - link "View My LOTS" [ref=f4e49]:
            - /url: /edit_lot
        - listitem [ref=f4e54] [cursor=pointer]:
          - generic [ref=f4e55]: LOT Documents
        - listitem [ref=f4e60] [cursor=pointer]:
          - link "View Buyer Bids" [ref=f4e61]:
            - /url: /bids
        - listitem [ref=f4e66] [cursor=pointer]:
          - generic [ref=f4e67]: View Specific Box#
        - listitem [ref=f4e72] [cursor=pointer]:
          - generic [ref=f4e73]: View Boxes
        - listitem
        - listitem [ref=f4e81] [cursor=pointer]:
          - generic [ref=f4e82]: Box Audit
        - listitem [ref=f4e87] [cursor=pointer]:
          - generic [ref=f4e88]: Create a Box
        - listitem [ref=f4e93] [cursor=pointer]:
          - generic [ref=f4e94]: Delete a Unit/Box
        - listitem [ref=f4e99] [cursor=pointer]:
          - generic [ref=f4e100]: Seller Reports
        - listitem
        - listitem [ref=f4e108] [cursor=pointer]:
          - generic [ref=f4e109]: Recent Comments
        - listitem [ref=f4e114] [cursor=pointer]:
          - link "Add/Edit Yard Info" [ref=f4e115]:
            - /url: /edit_yard
        - listitem [ref=f4e120] [cursor=pointer]:
          - link "Edit Workers" [ref=f4e121]:
            - /url: /edit_worker
        - listitem [ref=f4e126] [cursor=pointer]:
          - generic [ref=f4e127]: Sign Out
      - generic [ref=f4e132]:
        - generic [ref=f4e133]:
          - generic [ref=f4e134]:
            - text: Add Worker Info
            - button "Clear" [ref=f4e135] [cursor=pointer]
            - button "Save Worker Info" [ref=f4e136] [cursor=pointer]
          - generic [ref=f4e138]:
            - list [ref=f4e140]:
              - listitem [ref=f4e141]: Last Name
              - listitem [ref=f4e142]: First Name
              - listitem [ref=f4e143]: User Name
              - listitem [ref=f4e144]: Email
              - listitem [ref=f4e145]: Password
              - listitem [ref=f4e146]: Mobile Number
            - list [ref=f4e148]:
              - listitem [ref=f4e149]:
                - textbox "Last Name" [ref=f4e150]: Navarro
              - listitem [ref=f4e151]:
                - textbox "First Name" [ref=f4e152]: Morgan
              - listitem [ref=f4e153]:
                - textbox "User Name" [ref=f4e154]: QA-Jomar-
              - listitem [ref=f4e155]:
                - textbox "E-mail Address" [ref=f4e156]: qa.worker.f24b9d94.qa060gemccy@example.com
              - listitem [ref=f4e157]:
                - textbox "Password" [active] [ref=f4e158]
              - listitem [ref=f4e159]:
                - textbox "Mobile Number" [ref=f4e160]: 202 555 0140
        - generic [ref=f4e161]:
          - list:
            - listitem [ref=f4e162]: S 33 © 2026 ScrapCATapp
  - text:     
  - dialog "ERROR!" [ref=f4e164]:
    - heading "ERROR!" [level=2] [ref=f4e170]
    - generic [ref=f4e171]:
      - generic [ref=f4e172]: Username Invalid!
      - text: "!"
    - button "Back" [ref=f4e174] [cursor=pointer]
    - generic [ref=f4e175]: S © 2026 ScrapCATapp
```

# Test source

```ts
  204 |   expect(response.status(), 'Worker list HTTP status').toBe(200);
  205 |   await expect(page.getByText('Current Worker List')).toBeVisible();
  206 |   return response;
  207 | }
  208 | 
  209 | async function openAddWorker(page: Page, direct = false) {
  210 |   await openWorkerList(page, direct);
  211 |   if (direct) await page.goto('/add_worker');
  212 |   else await page.getByRole('button', { name: 'Add Worker' }).click();
  213 |   await expect(page).toHaveURL(/\/add_worker$/);
  214 |   await expect(page.getByText('Add Worker Info')).toBeVisible();
  215 |   await expect(page.getByPlaceholder('Last Name')).toBeVisible();
  216 | }
  217 | 
  218 | async function existingSyntheticWorker(page: Page) {
  219 |   const emailCells = page.locator('li').filter({
  220 |     hasText: /^qa\.worker\.[0-9a-f]{8}\.qa08[a-z0-9]+@example\.com$/,
  221 |   });
  222 |   await expect(emailCells.first(), 'An existing generated QA Worker is required for duplicate checks')
  223 |     .toBeVisible();
  224 |   for (let index = 0; index < await emailCells.count(); index++) {
  225 |     const cells = emailCells.nth(index).locator('xpath=ancestor::ul[1]').locator(':scope > li');
  226 |     if (await cells.count() !== 7) continue;
  227 |     const username = (await cells.nth(3).innerText()).trim();
  228 |     const email = (await cells.nth(4).innerText()).trim();
  229 |     if (/^QA-Jomar-.+/.test(username) && username.length <= 40) return { username, email };
  230 |   }
  231 |   throw new Error('No existing synthetic QA Worker with a valid username suffix was found.');
  232 | }
  233 | 
  234 | async function fillSaveForm(page: Page, data: SaveData, username?: string, email?: string,
  235 |   leaveInitialUsername = false) {
  236 |   const userField = page.getByPlaceholder('User Name');
  237 |   const fullUsername = username ?? (await userField.inputValue()) + data.usernameSuffix;
  238 |   await page.getByPlaceholder('Last Name').fill(data.lastName);
  239 |   await page.getByPlaceholder('First Name').fill(data.firstName);
  240 |   if (!leaveInitialUsername) await userField.fill(fullUsername);
  241 |   await page.getByPlaceholder('E-mail Address').fill(email ?? data.email);
  242 |   await page.getByPlaceholder('Mobile Number').fill(data.mobile);
  243 |   await fillCredential(page.getByPlaceholder('Password'), data.password);
  244 |   return fullUsername;
  245 | }
  246 | 
  247 | async function clearSavePassword(page: Page) {
  248 |   const field = page.getByPlaceholder('Password');
  249 |   if (await field.count()) await field.fill('').catch(() => {});
  250 | }
  251 | 
  252 | async function saveWithCapture(page: Page, data: SaveData, username: string, email: string) {
  253 |   let resolveCapture!: (value: SaveCapture) => void;
  254 |   let rejectCapture!: (reason: Error) => void;
  255 |   const captured = new Promise<SaveCapture>((resolve, reject) => {
  256 |     resolveCapture = resolve;
  257 |     rejectCapture = reject;
  258 |   });
  259 |   const handler = async (route: Route) => {
  260 |     try {
  261 |       const request = route.request();
  262 |       const payload = request.postDataJSON() as Record<string, unknown>;
  263 |       const response = await route.fetch();
  264 |       const rawBody = await response.json() as Record<string, unknown>;
  265 |       await route.fulfill({ response });
  266 |       resolveCapture({
  267 |         method: request.method(),
  268 |         path: new URL(request.url()).pathname,
  269 |         requestKeys: Object.keys(payload).sort(),
  270 |         mapping: {
  271 |           sellerIdPresent: Boolean(payload.seller_id),
  272 |           lastNameMatches: payload.last_name === data.lastName,
  273 |           firstNameMatches: payload.first_name === data.firstName,
  274 |           usernameMatches: payload.username === username,
  275 |           emailMatches: payload.email === email,
  276 |           mobileMatches: String(payload.mobile_number ?? '').replace(/\D/g, '') === data.mobile,
  277 |           passwordMatches: payload.password === data.password,
  278 |         },
  279 |         httpStatus: response.status(),
  280 |         body: { Message: rawBody.Message, Result: rawBody.Result },
  281 |       });
  282 |     } catch (error) {
  283 |       rejectCapture(error as Error);
  284 |       await route.continue().catch(() => {});
  285 |     }
  286 |   };
  287 |   await page.route('**/api/v2/add-worker', handler);
  288 |   let requestSeen = false;
  289 |   const onRequest = (request: Request) => {
  290 |     if (request.method() === 'POST' && new URL(request.url()).pathname === workerSavePath) {
  291 |       requestSeen = true;
  292 |     }
  293 |   };
  294 |   page.on('request', onRequest);
  295 |   try {
  296 |     await page.getByRole('button', { name: 'Save Worker Info' }).click();
  297 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  298 |     await Promise.race([
  299 |       captured,
  300 |       dialog.waitFor({ state: 'visible' }),
  301 |     ]);
  302 |     if (!requestSeen) {
  303 |       const message = await dialog.innerText();
> 304 |       throw new Error('Worker Save stopped before POST; UI feedback: '
      |             ^ Error: Worker Save stopped before POST; UI feedback: ERROR! | Username Invalid! | Back
  305 |         + message.split('\n').slice(0, 3).join(' | '));
  306 |     }
  307 |     return await captured;
  308 |   } finally {
  309 |     page.off('request', onRequest);
  310 |     await page.unroute('**/api/v2/add-worker', handler);
  311 |   }
  312 | }
  313 | 
  314 | async function attachSaveResult(info: TestInfo, capture: SaveCapture, outcome: Record<string, unknown>) {
  315 |   await info.attach('worker-save-result.json', {
  316 |     body: Buffer.from(JSON.stringify({ ...capture, ...outcome }, null, 2)),
  317 |     contentType: 'application/json',
  318 |   });
  319 | }
  320 | 
  321 | async function enterRecordedOrder(page: Page, data: WorkerData) {
  322 |   const last = page.getByPlaceholder('Last Name');
  323 |   const first = page.getByPlaceholder('First Name');
  324 |   const username = page.getByPlaceholder('User Name');
  325 |   const email = page.getByPlaceholder('E-mail Address');
  326 |   const password = page.getByPlaceholder('Password');
  327 |   const mobile = page.getByPlaceholder('Mobile Number');
  328 |   const prefix = await username.inputValue();
  329 |   const fullUsername = prefix + data.usernameSuffix;
  330 | 
  331 |   await last.fill(data.lastName);
  332 |   await first.fill(data.firstName);
  333 |   await username.fill(fullUsername);
  334 |   await email.fill(data.email);
  335 |   await email.press('Tab');
  336 |   await expect(password).toBeFocused();
  337 |   await password.fill(data.demoPassword);
  338 |   await mobile.click();
  339 |   await last.fill(data.editedLastName);
  340 |   await first.fill(data.editedFirstName);
  341 |   return { prefix, fullUsername };
  342 | }
  343 | 
  344 | test('SCA-WORKER-01 current worker list loads for the seller', async ({ page }, info) => {
  345 |   // Arrange/Act: register the list response before opening Edit Workers.
  346 |   const response = await openWorkerList(page);
  347 |   // Assert: navigation and the visible list structure are present.
  348 |   await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  349 |   for (const heading of ['Last Name', 'First Name', 'User Name', 'Email', 'Mobile Number', 'Action']) {
  350 |     await expect(page.getByText(heading, { exact: true }).first()).toBeVisible();
  351 |   }
  352 |   await expect(page.getByRole('button', { name: 'Add Worker' })).toBeVisible();
  353 |   await expect(page.getByRole('button', { name: 'View Deactivated Accounts' })).toBeVisible();
  354 |   const rows = await page.getByRole('link', { name: 'Edit Account' }).count();
  355 |   await info.attach('worker-list-summary.json', {
  356 |     body: Buffer.from(JSON.stringify({ httpStatus: response.status(), renderedRows: rows })),
  357 |     contentType: 'application/json',
  358 |   });
  359 | });
  360 | 
  361 | test('SCA-WORKER-02 Add Worker starts with six usable fields', async ({ page }) => {
  362 |   await openWorkerList(page);
  363 |   const writes = recordWorkerWrites(page);
  364 |   await page.getByRole('button', { name: 'Add Worker' }).click();
  365 |   await expect(page).toHaveURL(/\/add_worker$/);
  366 |   await expect(page.getByText('Add Worker Info')).toBeVisible();
  367 |   for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
  368 |     await expect(page.getByPlaceholder(label)).toBeEmpty();
  369 |   }
  370 |   const username = page.getByPlaceholder('User Name');
  371 |   await expect(username).toBeVisible();
  372 |   expect((await username.inputValue()).length, 'Seller username prefix').toBeGreaterThan(0);
  373 |   await expect(page.getByRole('button', { name: 'Clear' })).toBeVisible();
  374 |   await expect(page.getByRole('button', { name: 'Save Worker Info' })).toBeVisible();
  375 |   expect(writes, 'Opening Add Worker must not save a worker').toEqual([]);
  376 | });
  377 | 
  378 | test('SCA-WORKER-03 generated data follows recorded entry and edit order', async ({ page }, info) => {
  379 |   const data = generatedData(info, 'SCA-WORKER-03');
  380 |   await openAddWorker(page);
  381 |   const writes = recordWorkerWrites(page);
  382 |   const { fullUsername } = await enterRecordedOrder(page, data);
  383 |   await attachGenerated(info, data, fullUsername);
  384 |   const password = page.getByPlaceholder('Password');
  385 |   const passwordRetained = await password.inputValue() === data.demoPassword;
  386 |   await password.fill('');
  387 |   await expect(page.getByPlaceholder('Last Name')).toHaveValue(data.editedLastName);
  388 |   await expect(page.getByPlaceholder('First Name')).toHaveValue(data.editedFirstName);
  389 |   await expect(page.getByPlaceholder('User Name')).toHaveValue(fullUsername);
  390 |   await expect(page.getByPlaceholder('E-mail Address')).toHaveValue(data.email);
  391 |   expect(passwordRetained, 'Demonstration password was retained before clearing').toBe(true);
  392 |   await expect(page.getByPlaceholder('Mobile Number')).toBeEmpty();
  393 |   expect(writes, 'Field entry must not save a worker').toEqual([]);
  394 | });
  395 | 
  396 | test('SCA-WORKER-04 Clear resets every transient entry', async ({ page }, info) => {
  397 |   const data = generatedData(info, 'SCA-WORKER-04');
  398 |   await openAddWorker(page);
  399 |   const writes = recordWorkerWrites(page);
  400 |   const { prefix, fullUsername } = await enterRecordedOrder(page, data);
  401 |   await attachGenerated(info, data, fullUsername);
  402 |   await page.getByRole('button', { name: 'Clear' }).click();
  403 |   await expect(page).toHaveURL(/\/add_worker$/);
  404 |   for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
```