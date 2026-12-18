# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-04 Clear resets every transient entry
- Location: tests/sca/seller/worker/worker.spec.ts:472:1

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  getByPlaceholder('User Name')
Expected: "QA-Jomar-"
Received: "QA-Jomar-qa041fmywig"
Timeout:  60000ms

Call log:
  - Expect "toHaveValue" getByPlaceholder('User Name') with timeout 60000ms
  - waiting for getByPlaceholder('User Name')
    123 × locator resolved to <input id="UserW" type="text" name="UserW" tabindex="3" placeholder="User Name" onkeypress="if (!window.__cfRLUnblockHandlers) return false; return event.charCode != 32"/>
        - unexpected value "QA-Jomar-qa041fmywig"

```

```yaml
- textbox "User Name": QA-Jomar-qa041fmywig
```

# Test source

```ts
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
  429 |     body: Buffer.from(JSON.stringify({
  430 |       httpStatus: response.status(),
  431 |       renderedRows: rows,
  432 |     })),
  433 |     contentType: 'application/json',
  434 |   });
  435 | });
  436 | 
  437 | test('SCA-WORKER-02 Add Worker starts with six usable fields', async ({ page }) => {
  438 |   await openWorkerList(page);
  439 |   const writes = recordWorkerWrites(page);
  440 |   await page.getByRole('button', { name: 'Add Worker' }).click();
  441 |   await expect(page).toHaveURL(/\/add_worker$/);
  442 |   await expect(page.getByText('Add Worker Info')).toBeVisible();
  443 |   for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
  444 |     await expect(page.getByPlaceholder(label)).toBeEmpty();
  445 |   }
  446 |   const username = page.getByPlaceholder('User Name');
  447 |   await expect(username).toBeVisible();
  448 |   expect((await username.inputValue()).length, 'Seller username prefix').toBeGreaterThan(0);
  449 |   await expect(page.getByRole('button', { name: 'Clear' })).toBeVisible();
  450 |   await expect(page.getByRole('button', { name: 'Save Worker Info' })).toBeVisible();
  451 |   expect(writes, 'Opening Add Worker must not save a worker').toEqual([]);
  452 | });
  453 | 
  454 | test('SCA-WORKER-03 generated data follows recorded entry and edit order', async ({ page }, info) => {
  455 |   const data = generatedData(info, 'SCA-WORKER-03');
  456 |   await openAddWorker(page);
  457 |   const writes = recordWorkerWrites(page);
  458 |   const { fullUsername } = await enterRecordedOrder(page, data);
  459 |   await attachGenerated(info, data, fullUsername);
  460 |   const password = page.getByPlaceholder('Password');
  461 |   const passwordRetained = await password.inputValue() === data.demoPassword;
  462 |   await password.fill('');
  463 |   await expect(page.getByPlaceholder('Last Name')).toHaveValue(data.editedLastName);
  464 |   await expect(page.getByPlaceholder('First Name')).toHaveValue(data.editedFirstName);
  465 |   await expect(page.getByPlaceholder('User Name')).toHaveValue(fullUsername);
  466 |   await expect(page.getByPlaceholder('E-mail Address')).toHaveValue(data.email);
  467 |   expect(passwordRetained, 'Demonstration password was retained before clearing').toBe(true);
  468 |   await expect(page.getByPlaceholder('Mobile Number')).toBeEmpty();
  469 |   expect(writes, 'Field entry must not save a worker').toEqual([]);
  470 | });
  471 | 
  472 | test('SCA-WORKER-04 Clear resets every transient entry', async ({ page }, info) => {
  473 |   const data = generatedData(info, 'SCA-WORKER-04');
  474 |   await openAddWorker(page);
  475 |   const writes = recordWorkerWrites(page);
  476 |   const { prefix, fullUsername } = await enterRecordedOrder(page, data);
  477 |   await attachGenerated(info, data, fullUsername);
  478 |   await page.getByRole('button', { name: 'Clear' }).click();
  479 |   await expect(page).toHaveURL(/\/add_worker$/);
  480 |   for (const label of ['Last Name', 'First Name', 'E-mail Address', 'Password', 'Mobile Number']) {
  481 |     await expect(page.getByPlaceholder(label)).toBeEmpty();
  482 |   }
> 483 |   await expect(page.getByPlaceholder('User Name')).toHaveValue(prefix);
      |                                                    ^ Error: expect(locator).toHaveValue(expected) failed
  484 |   expect(writes, 'Clear must not save a worker').toEqual([]);
  485 | });
  486 | 
  487 | for (const omitted of ['all', 'last name', 'first name', 'username', 'email', 'password', 'mobile']) {
  488 |   test('SCA-WORKER-05 rejects missing ' + omitted + ' before a Worker API write', async ({ page }, info) => {
  489 |     const data = generatedSaveData(info, 'SCA-WORKER-05-' + omitted);
  490 |     await openAddWorker(page);
  491 |     const writes = recordWorkerWrites(page);
  492 |     if (omitted !== 'all') {
  493 |       await fillSaveForm(page, data, undefined, undefined, omitted === 'username');
  494 |       if (omitted === 'last name') await page.getByPlaceholder('Last Name').fill('');
  495 |       if (omitted === 'first name') await page.getByPlaceholder('First Name').fill('');
  496 |       if (omitted === 'email') await page.getByPlaceholder('E-mail Address').fill('');
  497 |       if (omitted === 'password') await clearSavePassword(page);
  498 |       if (omitted === 'mobile') await page.getByPlaceholder('Mobile Number').fill('');
  499 |     }
  500 |     const expected = omitted === 'username'
  501 |       ? 'Username Invalid!' : 'Please fill in all worker details!';
  502 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  503 |     let actual = '';
  504 |     try {
  505 |       await page.getByRole('button', { name: 'Save Worker Info' }).click();
  506 |       await expect(dialog).toBeVisible();
  507 |       actual = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  508 |     } finally {
  509 |       await clearSavePassword(page);
  510 |     }
  511 |     await expect(dialog).toContainText(expected);
  512 |     await expect(page).toHaveURL(/\/add_worker$/);
  513 |     expect(writes, 'Incomplete registration must not call a Worker write API').toEqual([]);
  514 |     await info.attach('worker-required-field-result.json', {
  515 |       body: Buffer.from(JSON.stringify({ omitted, uiFeedback: actual, workerWrites: writes })),
  516 |       contentType: 'application/json',
  517 |     });
  518 |   });
  519 | }
  520 | 
  521 | for (const conflict of ['username', 'email'] as const) {
  522 |   const caseId = conflict === 'username' ? 'SCA-WORKER-06' : 'SCA-WORKER-07';
  523 |   const expectedBody = conflict === 'username'
  524 |     ? { Message: 404, Result: 'Username already exists' }
  525 |     : { Message: 403, Result: 'Email already exists' };
  526 | 
  527 |   test(caseId + ' actual API rejects duplicate ' + conflict, async ({ page }, info) => {
  528 |     const data = generatedSaveData(info, caseId + '-api');
  529 |     const listResponse = await openWorkerList(page);
  530 |     const fixture = await existingSyntheticWorker(page);
  531 |     const countBefore = await page.getByRole('link', { name: 'Edit Account' }).count();
  532 |     await page.getByRole('button', { name: 'Add Worker' }).click();
  533 |     await expect(page).toHaveURL(/\/add_worker$/);
  534 |     const prefix = await page.getByPlaceholder('User Name').inputValue();
  535 |     const username = conflict === 'username' ? fixture.username : prefix + data.usernameSuffix;
  536 |     const email = conflict === 'email' ? fixture.email : data.email;
  537 |     const capture = await postDuplicateToApi(page, listResponse, data, username, email);
  538 |     await page.goto('/edit_worker');
  539 |     await expect.poll(() => page.getByRole('link', { name: 'Edit Account' }).count()).toBe(countBefore);
  540 |     await attachSaveResult(info, capture, {
  541 |       validationLayer: 'backend', duplicateField: conflict,
  542 |       listCountBefore: countBefore, listCountAfter: countBefore,
  543 |     });
  544 |     expect(capture.source).toBe('actual');
  545 |     expect(capture.method).toBe('POST');
  546 |     expect(capture.path).toBe(workerSavePath);
  547 |     expect(capture.requestKeys).toEqual([
  548 |       'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  549 |     ]);
  550 |     expect(capture.httpStatus).toBe(200);
  551 |     expect(capture.body).toEqual(expectedBody);
  552 |   });
  553 | 
  554 |   test(caseId + ' UI shows mocked duplicate ' + conflict + ' response', async ({ page }, info) => {
  555 |     const data = generatedSaveData(info, caseId + '-mock');
  556 |     await openAddWorker(page);
  557 |     const username = await fillSaveForm(page, data);
  558 |     let capture: SaveCapture;
  559 |     try {
  560 |       capture = await saveWithMockedResponse(page, data, username, expectedBody);
  561 |     } finally {
  562 |       await clearSavePassword(page);
  563 |     }
  564 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  565 |     await expect(dialog).toContainText(expectedBody.Result + '!');
  566 |     const uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  567 |     await attachSaveResult(info, capture, { validationLayer: 'frontend', uiFeedback, mocked: true });
  568 |     expect(capture.source).toBe('mocked');
  569 |     expect(capture.method).toBe('POST');
  570 |     expect(capture.path).toBe(workerSavePath);
  571 |     expect(Object.values(capture.mapping).every(Boolean), 'Safe request mapping').toBe(true);
  572 |     expect(capture.httpStatus).toBe(200);
  573 |     expect(capture.body).toEqual(expectedBody);
  574 |     await expect(page).toHaveURL(/\/add_worker$/);
  575 |   });
  576 | }
  577 | 
  578 | test('SCA-WORKER-08 creates one QA Worker and checks the final list state', async ({ page }, info) => {
  579 |   const data = generatedSaveData(info, 'SCA-WORKER-08');
  580 |   await openAddWorker(page);
  581 |   const username = await fillSaveForm(page, data);
  582 |   const feedback: string[] = [];
  583 |   await page.exposeFunction('__qaWorkerFeedback', (message: string) => feedback.push(message));
```