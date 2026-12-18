# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-06 rejects a duplicate QA username
- Location: tests/sca/seller/worker/worker.spec.ts:429:1

# Error details

```
TimeoutError: page.waitForRequest: Timeout 60000ms exceeded while waiting for event "request"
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
                - textbox "Last Name" [ref=f4e150]: Mendoza
              - listitem [ref=f4e151]:
                - textbox "First Name" [ref=f4e152]: Casey
              - listitem [ref=f4e153]:
                - textbox "User Name" [ref=f4e154]: QA-Jomar-
              - listitem [ref=f4e155]:
                - textbox "E-mail Address" [ref=f4e156]: qa.worker.905f4e06.qa060lu3l1b@example.com
              - listitem [ref=f4e157]:
                - textbox "Password" [active] [ref=f4e158]
              - listitem [ref=f4e159]:
                - textbox "Mobile Number" [ref=f4e160]: 202 555 0130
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
  186 |   const [signIn] = await Promise.all([
  187 |     apiResponse(page, 'POST', /^\/api\/web\/signin$/),
  188 |     page.getByRole('button', { name: /Log in/ }).click(),
  189 |   ]);
  190 |   expect(signIn.status(), 'Seller sign-in status').toBe(200);
  191 |   await expect(page).toHaveURL(/\/account_selection$/);
  192 |   await page.getByText('Seller Account', { exact: true }).filter({ visible: true }).click();
  193 |   await expect(page).toHaveURL(/\/dashboard$/);
  194 |   await expect(page.locator('#DashboardSpan')).toContainText('Seller Dashboard');
  195 | }
  196 | 
  197 | async function openWorkerList(page: Page, direct = false) {
  198 |   await signInAsSeller(page);
  199 |   const listResponse = apiResponse(page, 'GET', workerListPath);
  200 |   if (direct) await page.goto('/edit_worker');
  201 |   else await page.getByRole('link', { name: 'Edit Workers' }).click();
  202 |   await expect(page).toHaveURL(/\/edit_worker$/);
  203 |   const response = await listResponse;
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
  219 |   const emailCells = page.locator('li').filter({ hasText: /^qa\.worker\.validation\..+@example\.com$/ });
  220 |   await expect(emailCells.first(), 'An earlier synthetic QA Worker is required for duplicate checks')
  221 |     .toBeVisible();
  222 |   for (let index = 0; index < await emailCells.count(); index++) {
  223 |     const cells = emailCells.nth(index).locator('xpath=ancestor::ul[1]').locator(':scope > li');
  224 |     if (await cells.count() !== 7) continue;
  225 |     const username = (await cells.nth(3).innerText()).trim();
  226 |     const email = (await cells.nth(4).innerText()).trim();
  227 |     if (/^QA-Jomar-.+/.test(username) && username.length <= 40) return { username, email };
  228 |   }
  229 |   throw new Error('No existing synthetic QA Worker with a valid username suffix was found.');
  230 | }
  231 | 
  232 | async function fillSaveForm(page: Page, data: SaveData, username?: string, email?: string,
  233 |   leaveInitialUsername = false) {
  234 |   const userField = page.getByPlaceholder('User Name');
  235 |   const fullUsername = username ?? (await userField.inputValue()) + data.usernameSuffix;
  236 |   await page.getByPlaceholder('Last Name').fill(data.lastName);
  237 |   await page.getByPlaceholder('First Name').fill(data.firstName);
  238 |   if (!leaveInitialUsername) await userField.fill(fullUsername);
  239 |   await page.getByPlaceholder('E-mail Address').fill(email ?? data.email);
  240 |   await page.getByPlaceholder('Mobile Number').fill(data.mobile);
  241 |   await fillCredential(page.getByPlaceholder('Password'), data.password);
  242 |   return fullUsername;
  243 | }
  244 | 
  245 | async function clearSavePassword(page: Page) {
  246 |   const field = page.getByPlaceholder('Password');
  247 |   if (await field.count()) await field.fill('').catch(() => {});
  248 | }
  249 | 
  250 | async function saveWithCapture(page: Page, data: SaveData, username: string, email: string) {
  251 |   let resolveCapture!: (value: SaveCapture) => void;
  252 |   let rejectCapture!: (reason: Error) => void;
  253 |   const captured = new Promise<SaveCapture>((resolve, reject) => {
  254 |     resolveCapture = resolve;
  255 |     rejectCapture = reject;
  256 |   });
  257 |   const handler = async (route: Route) => {
  258 |     try {
  259 |       const request = route.request();
  260 |       const payload = request.postDataJSON() as Record<string, unknown>;
  261 |       const response = await route.fetch();
  262 |       const rawBody = await response.json() as Record<string, unknown>;
  263 |       await route.fulfill({ response });
  264 |       resolveCapture({
  265 |         method: request.method(),
  266 |         path: new URL(request.url()).pathname,
  267 |         requestKeys: Object.keys(payload).sort(),
  268 |         mapping: {
  269 |           sellerIdPresent: Boolean(payload.seller_id),
  270 |           lastNameMatches: payload.last_name === data.lastName,
  271 |           firstNameMatches: payload.first_name === data.firstName,
  272 |           usernameMatches: payload.username === username,
  273 |           emailMatches: payload.email === email,
  274 |           mobileMatches: String(payload.mobile_number ?? '').replace(/\D/g, '') === data.mobile,
  275 |           passwordMatches: payload.password === data.password,
  276 |         },
  277 |         httpStatus: response.status(),
  278 |         body: { Message: rawBody.Message, Result: rawBody.Result },
  279 |       });
  280 |     } catch (error) {
  281 |       rejectCapture(error as Error);
  282 |       await route.continue().catch(() => {});
  283 |     }
  284 |   };
  285 |   await page.route('**/api/v2/add-worker', handler);
> 286 |   const requestSeen = page.waitForRequest(request =>
      |                            ^ TimeoutError: page.waitForRequest: Timeout 60000ms exceeded while waiting for event "request"
  287 |     request.method() === 'POST' && new URL(request.url()).pathname === workerSavePath,
  288 |   );
  289 |   try {
  290 |     await page.getByRole('button', { name: 'Save Worker Info' }).click();
  291 |     await requestSeen;
  292 |     return await captured;
  293 |   } finally {
  294 |     await page.unroute('**/api/v2/add-worker', handler);
  295 |   }
  296 | }
  297 | 
  298 | async function attachSaveResult(info: TestInfo, capture: SaveCapture, outcome: Record<string, unknown>) {
  299 |   await info.attach('worker-save-result.json', {
  300 |     body: Buffer.from(JSON.stringify({ ...capture, ...outcome }, null, 2)),
  301 |     contentType: 'application/json',
  302 |   });
  303 | }
  304 | 
  305 | async function enterRecordedOrder(page: Page, data: WorkerData) {
  306 |   const last = page.getByPlaceholder('Last Name');
  307 |   const first = page.getByPlaceholder('First Name');
  308 |   const username = page.getByPlaceholder('User Name');
  309 |   const email = page.getByPlaceholder('E-mail Address');
  310 |   const password = page.getByPlaceholder('Password');
  311 |   const mobile = page.getByPlaceholder('Mobile Number');
  312 |   const prefix = await username.inputValue();
  313 |   const fullUsername = prefix + data.usernameSuffix;
  314 | 
  315 |   await last.fill(data.lastName);
  316 |   await first.fill(data.firstName);
  317 |   await username.fill(fullUsername);
  318 |   await email.fill(data.email);
  319 |   await email.press('Tab');
  320 |   await expect(password).toBeFocused();
  321 |   await password.fill(data.demoPassword);
  322 |   await mobile.click();
  323 |   await last.fill(data.editedLastName);
  324 |   await first.fill(data.editedFirstName);
  325 |   return { prefix, fullUsername };
  326 | }
  327 | 
  328 | test('SCA-WORKER-01 current worker list loads for the seller', async ({ page }, info) => {
  329 |   // Arrange/Act: register the list response before opening Edit Workers.
  330 |   const response = await openWorkerList(page);
  331 |   // Assert: navigation and the visible list structure are present.
  332 |   await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  333 |   for (const heading of ['Last Name', 'First Name', 'User Name', 'Email', 'Mobile Number', 'Action']) {
  334 |     await expect(page.getByText(heading, { exact: true }).first()).toBeVisible();
  335 |   }
  336 |   await expect(page.getByRole('button', { name: 'Add Worker' })).toBeVisible();
  337 |   await expect(page.getByRole('button', { name: 'View Deactivated Accounts' })).toBeVisible();
  338 |   const rows = await page.getByRole('link', { name: 'Edit Account' }).count();
  339 |   await info.attach('worker-list-summary.json', {
  340 |     body: Buffer.from(JSON.stringify({ httpStatus: response.status(), renderedRows: rows })),
  341 |     contentType: 'application/json',
  342 |   });
  343 | });
  344 | 
  345 | test('SCA-WORKER-02 Add Worker starts with six usable fields', async ({ page }) => {
  346 |   await openWorkerList(page);
  347 |   const writes = recordWorkerWrites(page);
  348 |   await page.getByRole('button', { name: 'Add Worker' }).click();
  349 |   await expect(page).toHaveURL(/\/add_worker$/);
  350 |   await expect(page.getByText('Add Worker Info')).toBeVisible();
  351 |   for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
  352 |     await expect(page.getByPlaceholder(label)).toBeEmpty();
  353 |   }
  354 |   const username = page.getByPlaceholder('User Name');
  355 |   await expect(username).toBeVisible();
  356 |   expect((await username.inputValue()).length, 'Seller username prefix').toBeGreaterThan(0);
  357 |   await expect(page.getByRole('button', { name: 'Clear' })).toBeVisible();
  358 |   await expect(page.getByRole('button', { name: 'Save Worker Info' })).toBeVisible();
  359 |   expect(writes, 'Opening Add Worker must not save a worker').toEqual([]);
  360 | });
  361 | 
  362 | test('SCA-WORKER-03 generated data follows recorded entry and edit order', async ({ page }, info) => {
  363 |   const data = generatedData(info, 'SCA-WORKER-03');
  364 |   await openAddWorker(page);
  365 |   const writes = recordWorkerWrites(page);
  366 |   const { fullUsername } = await enterRecordedOrder(page, data);
  367 |   await attachGenerated(info, data, fullUsername);
  368 |   const password = page.getByPlaceholder('Password');
  369 |   const passwordRetained = await password.inputValue() === data.demoPassword;
  370 |   await password.fill('');
  371 |   await expect(page.getByPlaceholder('Last Name')).toHaveValue(data.editedLastName);
  372 |   await expect(page.getByPlaceholder('First Name')).toHaveValue(data.editedFirstName);
  373 |   await expect(page.getByPlaceholder('User Name')).toHaveValue(fullUsername);
  374 |   await expect(page.getByPlaceholder('E-mail Address')).toHaveValue(data.email);
  375 |   expect(passwordRetained, 'Demonstration password was retained before clearing').toBe(true);
  376 |   await expect(page.getByPlaceholder('Mobile Number')).toBeEmpty();
  377 |   expect(writes, 'Field entry must not save a worker').toEqual([]);
  378 | });
  379 | 
  380 | test('SCA-WORKER-04 Clear resets every transient entry', async ({ page }, info) => {
  381 |   const data = generatedData(info, 'SCA-WORKER-04');
  382 |   await openAddWorker(page);
  383 |   const writes = recordWorkerWrites(page);
  384 |   const { prefix, fullUsername } = await enterRecordedOrder(page, data);
  385 |   await attachGenerated(info, data, fullUsername);
  386 |   await page.getByRole('button', { name: 'Clear' }).click();
```