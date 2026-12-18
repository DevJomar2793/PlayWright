# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-06 rejects a duplicate QA username
- Location: tests/sca/seller/worker/worker.spec.ts:428:1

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
                - textbox "Last Name" [ref=f4e150]: Santos
              - listitem [ref=f4e151]:
                - textbox "First Name" [ref=f4e152]: Taylor
              - listitem [ref=f4e153]:
                - textbox "User Name" [ref=f4e154]: QA-Jomar-
              - listitem [ref=f4e155]:
                - textbox "E-mail Address" [ref=f4e156]: qa.worker.966df716.qa060fabaom@example.com
              - listitem [ref=f4e157]:
                - textbox "Password" [active] [ref=f4e158]
              - listitem [ref=f4e159]:
                - textbox "Mobile Number" [ref=f4e160]: 202 555 0109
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
  183 |     process.env.SCA_USERNAME!);
  184 |   await fillCredential(page.getByPlaceholder('Password', { exact: true }),
  185 |     process.env.SCA_PASSWORD!);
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
  219 |   const emailCell = page.locator('li').filter({ hasText: /^qa\.worker\..+@example\.com$/ }).first();
  220 |   await expect(emailCell, 'An existing synthetic QA Worker is required for duplicate checks').toBeVisible();
  221 |   const cells = emailCell.locator('xpath=ancestor::ul[1]').locator(':scope > li');
  222 |   expect(await cells.count(), 'Worker List row structure').toBe(7);
  223 |   const username = (await cells.nth(3).innerText()).trim();
  224 |   const email = (await cells.nth(4).innerText()).trim();
  225 |   expect(username).toMatch(/^QA-/);
  226 |   expect(email).toMatch(/^qa\.worker\..+@example\.com$/);
  227 |   return { username, email };
  228 | }
  229 | 
  230 | async function fillSaveForm(page: Page, data: SaveData, username?: string, email?: string) {
  231 |   const userField = page.getByPlaceholder('User Name');
  232 |   const fullUsername = username ?? (await userField.inputValue()) + data.usernameSuffix;
  233 |   await page.getByPlaceholder('Last Name').fill(data.lastName);
  234 |   await page.getByPlaceholder('First Name').fill(data.firstName);
  235 |   await userField.fill(fullUsername);
  236 |   await page.getByPlaceholder('E-mail Address').fill(email ?? data.email);
  237 |   await page.getByPlaceholder('Mobile Number').fill(data.mobile);
  238 |   await fillCredential(page.getByPlaceholder('Password'), data.password);
  239 |   return fullUsername;
  240 | }
  241 | 
  242 | async function clearSavePassword(page: Page) {
  243 |   const field = page.getByPlaceholder('Password');
  244 |   if (await field.count()) await field.fill('').catch(() => {});
  245 | }
  246 | 
  247 | async function saveWithCapture(page: Page, data: SaveData, username: string, email: string) {
  248 |   let resolveCapture!: (value: SaveCapture) => void;
  249 |   let rejectCapture!: (reason: Error) => void;
  250 |   const captured = new Promise<SaveCapture>((resolve, reject) => {
  251 |     resolveCapture = resolve;
  252 |     rejectCapture = reject;
  253 |   });
  254 |   const handler = async (route: Route) => {
  255 |     try {
  256 |       const request = route.request();
  257 |       const payload = request.postDataJSON() as Record<string, unknown>;
  258 |       const response = await route.fetch();
  259 |       const rawBody = await response.json() as Record<string, unknown>;
  260 |       await route.fulfill({ response });
  261 |       resolveCapture({
  262 |         method: request.method(),
  263 |         path: new URL(request.url()).pathname,
  264 |         requestKeys: Object.keys(payload).sort(),
  265 |         mapping: {
  266 |           sellerIdPresent: Boolean(payload.seller_id),
  267 |           lastNameMatches: payload.last_name === data.lastName,
  268 |           firstNameMatches: payload.first_name === data.firstName,
  269 |           usernameMatches: payload.username === username,
  270 |           emailMatches: payload.email === email,
  271 |           mobileMatches: String(payload.mobile_number ?? '').replace(/\D/g, '') === data.mobile,
  272 |           passwordMatches: payload.password === data.password,
  273 |         },
  274 |         httpStatus: response.status(),
  275 |         body: { Message: rawBody.Message, Result: rawBody.Result },
  276 |       });
  277 |     } catch (error) {
  278 |       rejectCapture(error as Error);
  279 |       await route.continue().catch(() => {});
  280 |     }
  281 |   };
  282 |   await page.route('**/api/v2/add-worker', handler);
> 283 |   const requestSeen = page.waitForRequest(request =>
      |                            ^ TimeoutError: page.waitForRequest: Timeout 60000ms exceeded while waiting for event "request"
  284 |     request.method() === 'POST' && new URL(request.url()).pathname === workerSavePath,
  285 |   );
  286 |   try {
  287 |     await page.getByRole('button', { name: 'Save Worker Info' }).click();
  288 |     await requestSeen;
  289 |     return await captured;
  290 |   } finally {
  291 |     await page.unroute('**/api/v2/add-worker', handler);
  292 |   }
  293 | }
  294 | 
  295 | async function attachSaveResult(info: TestInfo, capture: SaveCapture, outcome: Record<string, unknown>) {
  296 |   await info.attach('worker-save-result.json', {
  297 |     body: Buffer.from(JSON.stringify({ ...capture, ...outcome }, null, 2)),
  298 |     contentType: 'application/json',
  299 |   });
  300 | }
  301 | 
  302 | async function enterRecordedOrder(page: Page, data: WorkerData) {
  303 |   const last = page.getByPlaceholder('Last Name');
  304 |   const first = page.getByPlaceholder('First Name');
  305 |   const username = page.getByPlaceholder('User Name');
  306 |   const email = page.getByPlaceholder('E-mail Address');
  307 |   const password = page.getByPlaceholder('Password');
  308 |   const mobile = page.getByPlaceholder('Mobile Number');
  309 |   const prefix = await username.inputValue();
  310 |   const fullUsername = prefix + data.usernameSuffix;
  311 | 
  312 |   await last.fill(data.lastName);
  313 |   await first.fill(data.firstName);
  314 |   await username.fill(fullUsername);
  315 |   await email.fill(data.email);
  316 |   await email.press('Tab');
  317 |   await expect(password).toBeFocused();
  318 |   await password.fill(data.demoPassword);
  319 |   await mobile.click();
  320 |   await last.fill(data.editedLastName);
  321 |   await first.fill(data.editedFirstName);
  322 |   return { prefix, fullUsername };
  323 | }
  324 | 
  325 | test('SCA-WORKER-01 current worker list loads for the seller', async ({ page }, info) => {
  326 |   // Arrange/Act: register the list response before opening Edit Workers.
  327 |   const response = await openWorkerList(page);
  328 |   // Assert: navigation and the visible list structure are present.
  329 |   await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  330 |   for (const heading of ['Last Name', 'First Name', 'User Name', 'Email', 'Mobile Number', 'Action']) {
  331 |     await expect(page.getByText(heading, { exact: true }).first()).toBeVisible();
  332 |   }
  333 |   await expect(page.getByRole('button', { name: 'Add Worker' })).toBeVisible();
  334 |   await expect(page.getByRole('button', { name: 'View Deactivated Accounts' })).toBeVisible();
  335 |   const rows = await page.getByRole('link', { name: 'Edit Account' }).count();
  336 |   await info.attach('worker-list-summary.json', {
  337 |     body: Buffer.from(JSON.stringify({ httpStatus: response.status(), renderedRows: rows })),
  338 |     contentType: 'application/json',
  339 |   });
  340 | });
  341 | 
  342 | test('SCA-WORKER-02 Add Worker starts with six usable fields', async ({ page }) => {
  343 |   await openWorkerList(page);
  344 |   const writes = recordWorkerWrites(page);
  345 |   await page.getByRole('button', { name: 'Add Worker' }).click();
  346 |   await expect(page).toHaveURL(/\/add_worker$/);
  347 |   await expect(page.getByText('Add Worker Info')).toBeVisible();
  348 |   for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
  349 |     await expect(page.getByPlaceholder(label)).toBeEmpty();
  350 |   }
  351 |   const username = page.getByPlaceholder('User Name');
  352 |   await expect(username).toBeVisible();
  353 |   expect((await username.inputValue()).length, 'Seller username prefix').toBeGreaterThan(0);
  354 |   await expect(page.getByRole('button', { name: 'Clear' })).toBeVisible();
  355 |   await expect(page.getByRole('button', { name: 'Save Worker Info' })).toBeVisible();
  356 |   expect(writes, 'Opening Add Worker must not save a worker').toEqual([]);
  357 | });
  358 | 
  359 | test('SCA-WORKER-03 generated data follows recorded entry and edit order', async ({ page }, info) => {
  360 |   const data = generatedData(info, 'SCA-WORKER-03');
  361 |   await openAddWorker(page);
  362 |   const writes = recordWorkerWrites(page);
  363 |   const { fullUsername } = await enterRecordedOrder(page, data);
  364 |   await attachGenerated(info, data, fullUsername);
  365 |   const password = page.getByPlaceholder('Password');
  366 |   const passwordRetained = await password.inputValue() === data.demoPassword;
  367 |   await password.fill('');
  368 |   await expect(page.getByPlaceholder('Last Name')).toHaveValue(data.editedLastName);
  369 |   await expect(page.getByPlaceholder('First Name')).toHaveValue(data.editedFirstName);
  370 |   await expect(page.getByPlaceholder('User Name')).toHaveValue(fullUsername);
  371 |   await expect(page.getByPlaceholder('E-mail Address')).toHaveValue(data.email);
  372 |   expect(passwordRetained, 'Demonstration password was retained before clearing').toBe(true);
  373 |   await expect(page.getByPlaceholder('Mobile Number')).toBeEmpty();
  374 |   expect(writes, 'Field entry must not save a worker').toEqual([]);
  375 | });
  376 | 
  377 | test('SCA-WORKER-04 Clear resets every transient entry', async ({ page }, info) => {
  378 |   const data = generatedData(info, 'SCA-WORKER-04');
  379 |   await openAddWorker(page);
  380 |   const writes = recordWorkerWrites(page);
  381 |   const { prefix, fullUsername } = await enterRecordedOrder(page, data);
  382 |   await attachGenerated(info, data, fullUsername);
  383 |   await page.getByRole('button', { name: 'Clear' }).click();
```