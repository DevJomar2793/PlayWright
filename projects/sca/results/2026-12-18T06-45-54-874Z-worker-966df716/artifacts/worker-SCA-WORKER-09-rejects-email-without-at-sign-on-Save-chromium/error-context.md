# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-09 rejects email without at sign on Save
- Location: tests/sca/seller/worker/worker.spec.ts:588:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('dialog', { name: 'ERROR!' })
Expected substring: "Username & Email Invalid!"
Received string:    "?!i  ERROR!×Email Invalid!BackCancelS  © 2026 ScrapCATapp"
Timeout: 60000ms

Call log:
  - Expect "toContainText" getByRole('dialog', { name: 'ERROR!' }) with timeout 60000ms
  - waiting for getByRole('dialog', { name: 'ERROR!' })
    121 × locator resolved to <div tabindex="-1" role="dialog" aria-modal="true" aria-live="assertive" aria-labelledby="swal2-title" aria-describedby="swal2-content" class="swal2-popup swal2-modal swal2-show">…</div>
        - unexpected value "?!i  ERROR!×Email Invalid!BackCancelS  © 2026 ScrapCATapp"

```

```yaml
- dialog "ERROR!":
  - heading "ERROR!" [level=2]
  - text: Email Invalid!
  - button "Back"
  - text: S © 2026 ScrapCATapp
```

# Test source

```ts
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
  606 |       await expect(dialog).toBeVisible();
  607 |       uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  608 |     } finally {
  609 |       await clearSavePassword(page);
  610 |     }
> 611 |     await expect(dialog).toContainText(expected);
      |                          ^ Error: expect(locator).toContainText(expected) failed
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
  707 | 
  708 | test('SCA-WORKER-13 field entry and Clear produce no worker write or page error', async ({ page }, info) => {
  709 |   const data = generatedData(info, 'SCA-WORKER-13');
  710 |   const errors: string[] = [];
  711 |   const failedWorkerRequests: string[] = [];
```