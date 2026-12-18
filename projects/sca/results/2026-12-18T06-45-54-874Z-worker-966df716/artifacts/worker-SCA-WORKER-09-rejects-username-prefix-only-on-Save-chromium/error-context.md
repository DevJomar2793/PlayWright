# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-09 rejects username prefix only on Save
- Location: tests/sca/seller/worker/worker.spec.ts:588:3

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
  - listitem: "33"
  - listitem: Rivera
  - listitem: Casey
  - listitem: QA-Jomar-qa081snrcjk
  - listitem: qa.worker.966df716.qa081snrcjk@example.com
  - listitem:
    - textbox: 202 555 0139
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2530
- list:
  - listitem: "34"
  - listitem: Mendoza
  - listitem: Riley
  - listitem: QA-Jomar-qaly0oht0wq
  - listitem: qa.worker.966df716.qaly0oht0wq@example.com
  - listitem:
    - textbox: 202 555 0154
  - listitem:
    - text: Deactivate |
    - link "Edit Account":
      - /url: /workerEdit_pw/2531
- list:
  - listitem: S 31 © 2026 ScrapCATapp
```

# Test source

```ts
  506 |     report();
  507 |   });
  508 |   let capture: SaveCapture;
  509 |   try {
  510 |     capture = await saveWithCapture(page, data, username, data.email);
  511 |   } finally {
  512 |     await clearSavePassword(page);
  513 |   }
  514 |   await expect(page).toHaveURL(/\/edit_worker$/);
  515 |   const usernameCell = page.getByText(username, { exact: true });
  516 |   await expect(usernameCell).toHaveCount(1);
  517 |   const row = usernameCell.locator('xpath=ancestor::ul[1]');
  518 |   const cells = row.locator(':scope > li');
  519 |   await expect(cells.nth(1)).toHaveText(data.lastName);
  520 |   await expect(cells.nth(2)).toHaveText(data.firstName);
  521 |   await expect(cells.nth(4)).toHaveText(data.email);
  522 |   const displayedMobile = await cells.nth(5).getByRole('textbox').inputValue();
  523 |   expect(displayedMobile.replace(/\D/g, '')).toBe(data.mobile);
  524 |   const editPath = await row.getByRole('link', { name: 'Edit Account' }).getAttribute('href');
  525 |   const successFeedback = [...new Set(feedback)].filter(message => /success|created|added/i.test(message));
  526 |   await attachSaveResult(info, capture, {
  527 |     username, email: data.email, mobile: data.mobile, editPath,
  528 |     listMatches: 1, successFeedback,
  529 |   });
  530 |   const screenshot = path.resolve('projects/sca/screen_shots', data.runId,
  531 |     info.project.name + '-' + info.testId + '-created.png');
  532 |   await mkdir(path.dirname(screenshot), { recursive: true });
  533 |   await page.screenshot({ path: screenshot, style: safeScreenshotStyle, animations: 'disabled' });
  534 |   await info.attach('worker-created-sanitized.png', { path: screenshot, contentType: 'image/png' });
  535 |   expect(capture.method).toBe('POST');
  536 |   expect(capture.path).toBe(workerSavePath);
  537 |   expect(capture.requestKeys).toEqual([
  538 |     'email', 'first_name', 'last_name', 'mobile_number', 'password', 'seller_id', 'username',
  539 |   ]);
  540 |   expect(Object.values(capture.mapping).every(Boolean), 'Safe field mapping and password equality').toBe(true);
  541 |   expect(capture.httpStatus).toBe(200);
  542 |   expect(capture.body).toEqual({ Message: 202, Result: 'Success' });
  543 |   expect.soft(successFeedback.length, 'Visible success feedback after Worker Save').toBeGreaterThan(0);
  544 | });
  545 | 
  546 | test('SCA-WORKER-09 email and username input boundaries do not save a worker', async ({ page }, info) => {
  547 |   const data = generatedData(info, 'SCA-WORKER-09');
  548 |   await openAddWorker(page);
  549 |   const writes = recordWorkerWrites(page);
  550 |   const email = page.getByPlaceholder('E-mail Address');
  551 |   const username = page.getByPlaceholder('User Name');
  552 |   const prefix = await username.inputValue();
  553 |   const malformedEmail = data.usernameSuffix + '.invalid';
  554 | 
  555 |   // Email format is checked on Save, so field entry must not create a worker.
  556 |   await email.fill(malformedEmail);
  557 |   await email.press('Tab');
  558 |   await expect(email).toHaveValue(malformedEmail);
  559 |   await expect(email).toHaveAttribute('type', 'text');
  560 | 
  561 |   // The seller prefix is retained when the editable suffix is cleared.
  562 |   await username.fill('');
  563 |   await expect(username).toHaveValue(prefix);
  564 |   await username.fill(prefix + data.usernameSuffix);
  565 |   await username.press('End');
  566 |   await page.keyboard.type(' ');
  567 |   await expect(username).toHaveValue(prefix + data.usernameSuffix);
  568 | 
  569 |   // Pasted text takes a different path from physical keypress filtering.
  570 |   const pastedUsername = prefix + data.usernameSuffix + ' ' + data.caseSeed.toString(36);
  571 |   await username.fill(pastedUsername);
  572 |   await expect(username).toHaveValue(pastedUsername);
  573 |   const longUsername = prefix + data.usernameSuffix.padEnd(255 - prefix.length, 'a');
  574 |   await username.fill(longUsername);
  575 |   await expect(username).toHaveValue(longUsername);
  576 |   await info.attach('worker-input-boundaries.json', {
  577 |     body: Buffer.from(JSON.stringify({
  578 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
  579 |       malformedEmail, prefixLength: prefix.length, longUsernameLength: longUsername.length,
  580 |       typedSpaceRejected: true, pastedSpaceRetained: true,
  581 |     }, null, 2)),
  582 |     contentType: 'application/json',
  583 |   });
  584 |   expect(writes, 'Field entry must not save a worker').toEqual([]);
  585 | });
  586 | 
  587 | for (const invalid of ['email without at sign', 'whitespace email', 'username prefix only']) {
  588 |   test('SCA-WORKER-09 rejects ' + invalid + ' on Save', async ({ page }, info) => {
  589 |     const data = generatedSaveData(info, 'SCA-WORKER-09-' + invalid);
  590 |     await openAddWorker(page);
  591 |     const writes = recordWorkerWrites(page);
  592 |     await fillSaveForm(page, data);
  593 |     if (invalid === 'email without at sign') {
  594 |       await page.getByPlaceholder('E-mail Address').fill(data.usernameSuffix + '.invalid');
  595 |     } else if (invalid === 'whitespace email') {
  596 |       await page.getByPlaceholder('E-mail Address').fill('   ');
  597 |     } else {
  598 |       await page.getByPlaceholder('User Name').fill('');
  599 |     }
  600 |     const expected = invalid === 'email without at sign' ? 'Username & Email Invalid!'
  601 |       : invalid === 'whitespace email' ? 'Email Invalid!' : 'Username Invalid!';
  602 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  603 |     let uiFeedback = '';
  604 |     try {
  605 |       await page.getByRole('button', { name: 'Save Worker Info' }).click();
> 606 |       await expect(dialog).toBeVisible();
      |                            ^ Error: expect(locator).toBeVisible() failed
  607 |       uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  608 |     } finally {
  609 |       await clearSavePassword(page);
  610 |     }
  611 |     await expect(dialog).toContainText(expected);
  612 |     await expect(page).toHaveURL(/\/add_worker$/);
  613 |     expect(writes, 'Invalid input must not call a Worker write API').toEqual([]);
  614 |     await info.attach('worker-invalid-input-result.json', {
  615 |       body: Buffer.from(JSON.stringify({ invalid, uiFeedback, workerWrites: writes })),
  616 |       contentType: 'application/json',
  617 |     });
  618 |   });
  619 | }
  620 | 
  621 | test('SCA-WORKER-10 Mobile Number filters typed non-digits', async ({ page }, info) => {
  622 |   const data = generatedData(info, 'SCA-WORKER-10');
  623 |   await openAddWorker(page);
  624 |   const mobile = page.getByPlaceholder('Mobile Number');
  625 |   const digits = data.mobile.slice(0, 6);
  626 |   const invalidCharacter = ['a', '!', '#'][data.caseSeed % 3];
  627 |   const mixedText = data.mobile.slice(0, 2) + invalidCharacter + data.mobile.slice(2, 4);
  628 |   await mobile.focus();
  629 |   await page.keyboard.type(digits);
  630 |   await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  631 |   await page.keyboard.type(invalidCharacter);
  632 |   await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  633 |   await mobile.fill('');
  634 |   await mobile.focus();
  635 |   await page.keyboard.insertText(mixedText);
  636 |   const inserted = await mobile.inputValue();
  637 |   await info.attach('mobile-input-observation.json', {
  638 |     body: Buffer.from(JSON.stringify({
  639 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
  640 |       generatedDigits: digits, controlledInsertedText: mixedText, retainedAfterInsert: inserted,
  641 |       htmlName: await mobile.getAttribute('name'),
  642 |     }, null, 2)),
  643 |     contentType: 'application/json',
  644 |   });
  645 |   await expect(page).toHaveURL(/\/add_worker$/);
  646 | });
  647 | 
  648 | test('SCA-WORKER-11 Password field masks demonstration input', async ({ page }, info) => {
  649 |   const data = generatedData(info, 'SCA-WORKER-11');
  650 |   await openAddWorker(page);
  651 |   await info.attach('generated-worker-data.json', {
  652 |     body: Buffer.from(JSON.stringify({
  653 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed, email: data.email,
  654 |       demoPassword: '[omitted; no real credential was used]',
  655 |     }, null, 2)),
  656 |     contentType: 'application/json',
  657 |   });
  658 |   const email = page.getByPlaceholder('E-mail Address');
  659 |   const password = page.getByPlaceholder('Password');
  660 |   await email.fill(data.email);
  661 |   await email.press('Tab');
  662 |   await expect(password).toBeFocused();
  663 |   await password.fill(data.demoPassword);
  664 |   const inputType = await password.getAttribute('type');
  665 |   await password.fill('');
  666 |   expect(inputType, 'Password field type after demonstration input').toBe('password');
  667 | });
  668 | 
  669 | test('SCA-WORKER-12 mobile controls and visible images fit @mobile', async ({ page }, info) => {
  670 |   await openAddWorker(page, true);
  671 |   const geometry = await page.evaluate(() => ({
  672 |     viewport: innerWidth,
  673 |     documentWidth: document.documentElement.scrollWidth,
  674 |     controls: Array.from(document.querySelectorAll(
  675 |       '#LastNameW,#FirstNameW,#UserW,#EmailW,#PassW,#MobileW,#SaveWorker,#ClearWorker',
  676 |     )).map(element => ({
  677 |       id: element.id,
  678 |       visible: element.getClientRects().length > 0,
  679 |       right: Math.round(element.getBoundingClientRect().right),
  680 |     })),
  681 |     images: Array.from(document.images).filter(image => image.getClientRects().length > 0)
  682 |       .map(image => ({
  683 |         alt: image.alt,
  684 |         loaded: image.complete && image.naturalWidth > 0,
  685 |         proportion: image.getBoundingClientRect().width / image.getBoundingClientRect().height,
  686 |         naturalProportion: image.naturalWidth / image.naturalHeight,
  687 |       })),
  688 |     mediaCount: document.querySelectorAll('video,audio,iframe').length,
  689 |   }));
  690 |   await info.attach('mobile-worker-geometry.json', {
  691 |     body: Buffer.from(JSON.stringify(geometry, null, 2)),
  692 |     contentType: 'application/json',
  693 |   });
  694 |   expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewport);
  695 |   expect(geometry.controls).toHaveLength(8);
  696 |   for (const control of geometry.controls) {
  697 |     expect(control.visible, control.id + ' visibility').toBe(true);
  698 |     expect(control.right, control.id + ' right edge').toBeLessThanOrEqual(geometry.viewport);
  699 |   }
  700 |   expect(geometry.images.length).toBeGreaterThan(0);
  701 |   for (const image of geometry.images) {
  702 |     expect(image.loaded).toBe(true);
  703 |     expect(image.proportion).toBeCloseTo(image.naturalProportion, 1);
  704 |   }
  705 |   expect(geometry.mediaCount).toBe(0);
  706 | });
```