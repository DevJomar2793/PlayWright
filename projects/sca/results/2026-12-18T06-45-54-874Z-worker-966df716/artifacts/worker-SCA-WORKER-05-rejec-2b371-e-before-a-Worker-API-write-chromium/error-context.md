# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-05 rejects missing username before a Worker API write
- Location: tests/sca/seller/worker/worker.spec.ts:393:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog', { name: 'ERROR!' })
Expected: visible
Timeout: 60000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('dialog', { name: 'ERROR!' }) with timeout 60000ms
  - waiting for getByRole('dialog', { name: 'ERROR!' })
    - waiting for "https://www-test.scrapcatapp.com/edit_worker" navigation to finish...
    - navigated to "https://www-test.scrapcatapp.com/edit_worker"

```

```yaml
- list:
  - listitem: 
  - listitem:
    - link:
      - /url: /
      - img
- text: "Click for More Quick Links Platinum: $1,326 ( +55 ) | Palladium: $909 ( +56 ) | Rhodium: $7,950 ( +0 ) Click Here for Previous Prices"
- list:
  - listitem:
    - link:
      - /url: https://www-test.scrapcatapp.com/dashboard
      - img
  - listitem: QA-Jomar
  - listitem: 
- list:
  - listitem:
    - link "Dashboard":
      - /url: /dashboard
      - img
      - text: Dashboard
  - listitem:
    - link "Marketplace":
      - /url: /mp/marketplace
      - img
      - text: Marketplace
  - listitem:
    - link "Create a LOT":
      - /url: /create_lot
      - img
      - text: Create a LOT
  - listitem:
    - link "View My LOTS":
      - /url: /edit_lot
      - img
      - text: View My LOTS
  - listitem:
    - img
    - text: LOT Documents
  - listitem:
    - link "View Buyer Bids":
      - /url: /bids
      - img
      - text: View Buyer Bids
  - listitem:
    - img
    - text: View Specific Box#
  - listitem:
    - img
    - text: View Boxes
    - img
  - listitem
  - listitem:
    - img
    - text: Box Audit
  - listitem:
    - img
    - text: Create a Box
  - listitem:
    - img
    - text: Delete a Unit/Box
  - listitem:
    - img
    - text: Seller Reports
    - img
  - listitem
  - listitem:
    - img
    - text: Recent Comments
  - listitem:
    - link "Add/Edit Yard Info":
      - /url: /edit_yard
      - img
      - text: Add/Edit Yard Info
  - listitem:
    - link "Edit Workers":
      - /url: /edit_worker
      - img
      - text: Edit Workers
  - listitem:
    - img
    - text: Sign Out
- text: Current Worker List
- link "Add Worker":
  - /url: /add_worker
  - button "Add Worker"
- link "View Deactivated Accounts":
  - /url: /deac_worker
  - button "View Deactivated Accounts"
- list:
  - listitem: "#"
  - listitem: Last Name
  - listitem: First Name
  - listitem: User Name
  - listitem: Email
  - listitem: Mobile Number
  - listitem: Action
- list:
  - listitem: "1"
  - listitem: Cerrado
  - listitem: Jomar
  - listitem: QA-Jomar-Worker
  - listitem: jomartest222@gmail.com
  - listitem:
    - textbox: 434 534 5345
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2227
- list:
  - listitem: "2"
  - listitem: Tulfo
  - listitem: Joanna
  - listitem: QA-Jomar-Jo
  - listitem: Joanna@scrapcatadmin.com
  - listitem:
    - textbox: 435 345 3453
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2471
- list:
  - listitem: "3"
  - listitem: test-lastanme
  - listitem: test-lastname
  - listitem: QA-Jomar-test-worker12345
  - listitem: test12344444555@gmail.com
  - listitem:
    - textbox: 123 123 1231
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2500
- list:
  - listitem: "4"
  - listitem: Validation
  - listitem: QATest
  - listitem: QA-Jomar-qamxsg5g40bj1o
  - listitem: qa.worker.mxsg5g40bj1o@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2501
- list:
  - listitem: "5"
  - listitem: Duplicate
  - listitem: QATest
  - listitem: QA-Jomar-qamxsg5g40bj1z
  - listitem: qa.worker.dupe.mxsg8bzt@example.com
  - listitem:
    - textbox: 202 555 0148
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2502
- list:
  - listitem: "6"
  - listitem: "null"
  - listitem: QaFirst
  - listitem: QA-Jomar-Q1095756
  - listitem: qa.worker.validation.109575.6@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2503
- list:
  - listitem: "7"
  - listitem: QaLast
  - listitem: "null"
  - listitem: QA-Jomar-Q1095757
  - listitem: qa.worker.validation.109575.7@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2504
- list:
  - listitem: "8"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-Q10957510
  - listitem: qa.worker.validation.109575.10@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2505
- list:
  - listitem: "9"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-E1475424
  - listitem: qa+tag@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2506
- list:
  - listitem: "10"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-E1980364
  - listitem: qa+tag198036@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2507
- list:
  - listitem: "11"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-E1980365
  - listitem: qa.worker.validation.198036.5@example.com
  - listitem:
    - textbox: 202 555 014
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2508
- list:
  - listitem: "12"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-E1980366
  - listitem: qa.worker.validation.198036.6@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2509
- list:
  - listitem: "13"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-E1980367
  - listitem: qa.worker.validation.198036.7@example.com
  - listitem:
    - textbox: 120 255 5014
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2510
- list:
  - listitem: "14"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-E1980368
  - listitem: qa.worker.validation.198036.8@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2511
- list:
  - listitem: "15"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-E1980369
  - listitem: qa.worker.validation.198036.9@example.com
  - listitem:
    - textbox: 202 550 147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2512
- list:
  - listitem: "16"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-E19803610
  - listitem: qa.worker.validation.198036.10@example.com
  - listitem:
    - textbox: 202 555 017
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2513
- list:
  - listitem: "17"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-a
  - listitem: qa.worker.validation.u.248902.1@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2514
- list:
  - listitem: "18"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-ab
  - listitem: qa.worker.validation.u.248902.2@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2515
- list:
  - listitem: "19"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-abc
  - listitem: qa.worker.validation.u.248902.3@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2516
- list:
  - listitem: "20"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-abcd
  - listitem: qa.worker.validation.u.248902.4@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2517
- list:
  - listitem: "21"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-abcdefgh
  - listitem: qa.worker.validation.u.248902.5@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2518
- list:
  - listitem: "22"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-aaaaaaaaaaaaaaaaaaaaaa2
  - listitem: qa.worker.validation.u.248902.6@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2519
- list:
  - listitem: "23"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
  - listitem: qa.worker.validation.u.248902.7@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2520
- list:
  - listitem: "24"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
  - listitem: qa.worker.validation.u.248902.8@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2521
- list:
  - listitem: "25"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
  - listitem: qa.worker.validation.u.248902.9@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2522
- list:
  - listitem: "26"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-a_b248902
  - listitem: qa.worker.validation.u.248902.10@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2523
- list:
  - listitem: "27"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-a.b248902
  - listitem: qa.worker.validation.u.248902.11@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2524
- list:
  - listitem: "28"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-a@b248902
  - listitem: qa.worker.validation.u.248902.12@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2525
- list:
  - listitem: "29"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-a b248902
  - listitem: qa.worker.validation.u.248902.13@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2526
- list:
  - listitem: "30"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-a-b248902
  - listitem: qa.worker.validation.u.248902.14@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2527
- list:
  - listitem: "31"
  - listitem: QaLast
  - listitem: QaFirst
  - listitem: QA-Jomar-ébc248902
  - listitem: qa.worker.validation.u.248902.15@example.com
  - listitem:
    - textbox: 202 555 0147
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2528
- list:
  - listitem: "32"
  - listitem: Mendoza
  - listitem: Casey
  - listitem: QA-Jomar-qame1t0aovk
  - listitem: qa.worker.966df716.qame1t0aovk@example.com
  - listitem:
    - textbox: 202 555 0140
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2529
- list:
  - listitem: S 31 © 2026 ScrapCATapp
```

# Test source

```ts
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
  384 |   await expect(page).toHaveURL(/\/add_worker$/);
  385 |   for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
  386 |     await expect(page.getByPlaceholder(label)).toBeEmpty();
  387 |   }
  388 |   await expect(page.getByPlaceholder('User Name')).toHaveValue(prefix);
  389 |   expect(writes, 'Clear must not save a worker').toEqual([]);
  390 | });
  391 | 
  392 | for (const omitted of ['all', 'last name', 'first name', 'username', 'email', 'password', 'mobile']) {
  393 |   test('SCA-WORKER-05 rejects missing ' + omitted + ' before a Worker API write', async ({ page }, info) => {
  394 |     const data = generatedSaveData(info, 'SCA-WORKER-05-' + omitted);
  395 |     await openAddWorker(page);
  396 |     const writes = recordWorkerWrites(page);
  397 |     const username = page.getByPlaceholder('User Name');
  398 |     if (omitted !== 'all') {
  399 |       await fillSaveForm(page, data);
  400 |       if (omitted === 'last name') await page.getByPlaceholder('Last Name').fill('');
  401 |       if (omitted === 'first name') await page.getByPlaceholder('First Name').fill('');
  402 |       if (omitted === 'username') await username.fill('');
  403 |       if (omitted === 'email') await page.getByPlaceholder('E-mail Address').fill('');
  404 |       if (omitted === 'password') await clearSavePassword(page);
  405 |       if (omitted === 'mobile') await page.getByPlaceholder('Mobile Number').fill('');
  406 |     }
  407 |     const expected = omitted === 'username'
  408 |       ? 'Username Invalid!' : 'Please fill in all worker details!';
  409 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  410 |     let actual = '';
  411 |     try {
  412 |       await page.getByRole('button', { name: 'Save Worker Info' }).click();
> 413 |       await expect(dialog).toBeVisible();
      |                            ^ Error: expect(locator).toBeVisible() failed
  414 |       actual = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  415 |     } finally {
  416 |       await clearSavePassword(page);
  417 |     }
  418 |     await expect(dialog).toContainText(expected);
  419 |     await expect(page).toHaveURL(/\/add_worker$/);
  420 |     expect(writes, 'Incomplete registration must not call a Worker write API').toEqual([]);
  421 |     await info.attach('worker-required-field-result.json', {
  422 |       body: Buffer.from(JSON.stringify({ omitted, uiFeedback: actual, workerWrites: writes })),
  423 |       contentType: 'application/json',
  424 |     });
  425 |   });
  426 | }
  427 | 
  428 | test('SCA-WORKER-06 rejects a duplicate QA username', async ({ page }, info) => {
  429 |   const data = generatedSaveData(info, 'SCA-WORKER-06');
  430 |   await openWorkerList(page);
  431 |   const fixture = await existingSyntheticWorker(page);
  432 |   const countBefore = await page.getByRole('link', { name: 'Edit Account' }).count();
  433 |   await page.getByRole('button', { name: 'Add Worker' }).click();
  434 |   await expect(page).toHaveURL(/\/add_worker$/);
  435 |   await fillSaveForm(page, data, fixture.username);
  436 |   let capture: SaveCapture;
  437 |   try {
  438 |     capture = await saveWithCapture(page, data, fixture.username, data.email);
  439 |   } finally {
  440 |     await clearSavePassword(page);
  441 |   }
  442 |   const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  443 |   await expect(dialog).toContainText('Username already exists!');
  444 |   const uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  445 |   await page.getByRole('button', { name: 'Back' }).click();
  446 |   await page.goto('/edit_worker');
  447 |   await expect.poll(() => page.getByRole('link', { name: 'Edit Account' }).count()).toBe(countBefore);
  448 |   await attachSaveResult(info, capture, { uiFeedback, listCountBefore: countBefore, listCountAfter: countBefore });
  449 |   expect(capture.method).toBe('POST');
  450 |   expect(capture.path).toBe(workerSavePath);
  451 |   expect(capture.requestKeys).toEqual([
  452 |     'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  453 |   ]);
  454 |   expect(Object.values(capture.mapping).every(Boolean), 'Safe field mapping and password equality').toBe(true);
  455 |   expect(capture.httpStatus).toBe(200);
  456 |   expect(capture.body).toEqual({ Message: 404, Result: 'Username already exists' });
  457 | });
  458 | 
  459 | test('SCA-WORKER-07 rejects a duplicate QA email', async ({ page }, info) => {
  460 |   const data = generatedSaveData(info, 'SCA-WORKER-07');
  461 |   await openWorkerList(page);
  462 |   const fixture = await existingSyntheticWorker(page);
  463 |   const countBefore = await page.getByRole('link', { name: 'Edit Account' }).count();
  464 |   await page.getByRole('button', { name: 'Add Worker' }).click();
  465 |   await expect(page).toHaveURL(/\/add_worker$/);
  466 |   const username = await fillSaveForm(page, data, undefined, fixture.email);
  467 |   let capture: SaveCapture;
  468 |   try {
  469 |     capture = await saveWithCapture(page, data, username, fixture.email);
  470 |   } finally {
  471 |     await clearSavePassword(page);
  472 |   }
  473 |   const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  474 |   await expect(dialog).toContainText('Email already exists!');
  475 |   const uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  476 |   await page.getByRole('button', { name: 'Back' }).click();
  477 |   await page.goto('/edit_worker');
  478 |   await expect.poll(() => page.getByRole('link', { name: 'Edit Account' }).count()).toBe(countBefore);
  479 |   await attachSaveResult(info, capture, { uiFeedback, listCountBefore: countBefore, listCountAfter: countBefore });
  480 |   expect(capture.method).toBe('POST');
  481 |   expect(capture.path).toBe(workerSavePath);
  482 |   expect(capture.requestKeys).toEqual([
  483 |     'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  484 |   ]);
  485 |   expect(Object.values(capture.mapping).every(Boolean), 'Safe field mapping and password equality').toBe(true);
  486 |   expect(capture.httpStatus).toBe(200);
  487 |   expect(capture.body).toEqual({ Message: 403, Result: 'Email already exists' });
  488 | });
  489 | 
  490 | test('SCA-WORKER-08 creates one QA Worker and checks the final list state', async ({ page }, info) => {
  491 |   const data = generatedSaveData(info, 'SCA-WORKER-08');
  492 |   await openAddWorker(page);
  493 |   const username = await fillSaveForm(page, data);
  494 |   const feedback: string[] = [];
  495 |   await page.exposeFunction('__qaWorkerFeedback', (message: string) => feedback.push(message));
  496 |   await page.evaluate(() => {
  497 |     const report = () => {
  498 |       const callback = (window as typeof window & { __qaWorkerFeedback: (value: string) => void })
  499 |         .__qaWorkerFeedback;
  500 |       for (const element of document.querySelectorAll('.swal2-popup,[role="alert"],[role="status"],.toast')) {
  501 |         const message = (element as HTMLElement).innerText?.trim();
  502 |         if (message) callback(message.slice(0, 200));
  503 |       }
  504 |     };
  505 |     new MutationObserver(report).observe(document.body, { childList: true, subtree: true, characterData: true });
  506 |     report();
  507 |   });
  508 |   let capture: SaveCapture;
  509 |   try {
  510 |     capture = await saveWithCapture(page, data, username, data.email);
  511 |   } finally {
  512 |     await clearSavePassword(page);
  513 |   }
```