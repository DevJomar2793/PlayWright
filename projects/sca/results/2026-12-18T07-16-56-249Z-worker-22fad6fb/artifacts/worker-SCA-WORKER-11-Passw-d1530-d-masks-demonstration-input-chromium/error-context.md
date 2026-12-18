# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: worker.spec.ts >> SCA-WORKER-11 Password field masks demonstration input
- Location: tests/sca/seller/worker/worker.spec.ts:734:1

# Error details

```
Error: Password field type after demonstration input

expect(received).toBe(expected) // Object.is equality

Expected: "password"
Received: "text"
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
                - textbox "E-mail Address" [ref=f4e159]: worker-qa111tlrxli@example.invalid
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
  652 |   await username.fill(prefix + data.usernameSuffix);
  653 |   await username.press('End');
  654 |   await page.keyboard.type(' ');
  655 |   await expect(username).toHaveValue(prefix + data.usernameSuffix);
  656 | 
  657 |   // Pasted text takes a different path from physical keypress filtering.
  658 |   const pastedUsername = prefix + data.usernameSuffix + ' ' + data.caseSeed.toString(36);
  659 |   await username.fill(pastedUsername);
  660 |   await expect(username).toHaveValue(pastedUsername);
  661 |   const longUsername = prefix + data.usernameSuffix.padEnd(255 - prefix.length, 'a');
  662 |   await username.fill(longUsername);
  663 |   await expect(username).toHaveValue(longUsername);
  664 |   await info.attach('worker-input-boundaries.json', {
  665 |     body: Buffer.from(JSON.stringify({
  666 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
  667 |       malformedEmail, prefixLength: prefix.length, longUsernameLength: longUsername.length,
  668 |       typedSpaceRejected: true, pastedSpaceRetained: true,
  669 |     }, null, 2)),
  670 |     contentType: 'application/json',
  671 |   });
  672 |   expect(writes, 'Field entry must not save a worker').toEqual([]);
  673 | });
  674 | 
  675 | for (const invalid of ['email without at sign', 'whitespace email', 'username prefix only']) {
  676 |   test('SCA-WORKER-09 rejects ' + invalid + ' on Save', async ({ page }, info) => {
  677 |     const data = generatedSaveData(info, 'SCA-WORKER-09-' + invalid);
  678 |     await openAddWorker(page);
  679 |     const writes = recordWorkerWrites(page);
  680 |     await fillSaveForm(page, data, undefined, undefined, invalid === 'username prefix only');
  681 |     if (invalid === 'email without at sign') {
  682 |       await page.getByPlaceholder('E-mail Address').fill(data.usernameSuffix + '.invalid');
  683 |     } else if (invalid === 'whitespace email') {
  684 |       await page.getByPlaceholder('E-mail Address').fill('   ');
  685 |     }
  686 |     const expected = invalid === 'email without at sign' ? 'Email Invalid!'
  687 |       : invalid === 'whitespace email' ? 'Email Invalid!' : 'Username Invalid!';
  688 |     const dialog = page.getByRole('dialog', { name: 'ERROR!' });
  689 |     let uiFeedback = '';
  690 |     try {
  691 |       await page.getByRole('button', { name: 'Save Worker Info' }).click();
  692 |       await expect(dialog).toBeVisible();
  693 |       uiFeedback = (await dialog.innerText()).split('\n').slice(0, 3).join(' | ');
  694 |     } finally {
  695 |       await clearSavePassword(page);
  696 |     }
  697 |     await expect(dialog).toContainText(expected);
  698 |     await expect(page).toHaveURL(/\/add_worker$/);
  699 |     expect(writes, 'Invalid input must not call a Worker write API').toEqual([]);
  700 |     await info.attach('worker-invalid-input-result.json', {
  701 |       body: Buffer.from(JSON.stringify({ invalid, uiFeedback, workerWrites: writes })),
  702 |       contentType: 'application/json',
  703 |     });
  704 |   });
  705 | }
  706 | 
  707 | test('SCA-WORKER-10 Mobile Number filters typed non-digits', async ({ page }, info) => {
  708 |   const data = generatedData(info, 'SCA-WORKER-10');
  709 |   await openAddWorker(page);
  710 |   const mobile = page.getByPlaceholder('Mobile Number');
  711 |   const digits = data.mobile.slice(0, 6);
  712 |   const invalidCharacter = ['a', '!', '#'][data.caseSeed % 3];
  713 |   const mixedText = data.mobile.slice(0, 2) + invalidCharacter + data.mobile.slice(2, 4);
  714 |   await mobile.focus();
  715 |   await page.keyboard.type(digits);
  716 |   await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  717 |   await page.keyboard.type(invalidCharacter);
  718 |   await expect.poll(async () => (await mobile.inputValue()).replace(/\D/g, '')).toBe(digits);
  719 |   await mobile.fill('');
  720 |   await mobile.focus();
  721 |   await page.keyboard.insertText(mixedText);
  722 |   const inserted = await mobile.inputValue();
  723 |   await info.attach('mobile-input-observation.json', {
  724 |     body: Buffer.from(JSON.stringify({
  725 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed,
  726 |       generatedDigits: digits, controlledInsertedText: mixedText, retainedAfterInsert: inserted,
  727 |       htmlName: await mobile.getAttribute('name'),
  728 |     }, null, 2)),
  729 |     contentType: 'application/json',
  730 |   });
  731 |   await expect(page).toHaveURL(/\/add_worker$/);
  732 | });
  733 | 
  734 | test('SCA-WORKER-11 Password field masks demonstration input', async ({ page }, info) => {
  735 |   const data = generatedData(info, 'SCA-WORKER-11');
  736 |   await openAddWorker(page);
  737 |   await info.attach('generated-worker-data.json', {
  738 |     body: Buffer.from(JSON.stringify({
  739 |       runId: data.runId, runSeed: data.runSeed, caseSeed: data.caseSeed, email: data.email,
  740 |       demoPassword: '[omitted; no real credential was used]',
  741 |     }, null, 2)),
  742 |     contentType: 'application/json',
  743 |   });
  744 |   const email = page.getByPlaceholder('E-mail Address');
  745 |   const password = page.getByPlaceholder('Password');
  746 |   await email.fill(data.email);
  747 |   await email.press('Tab');
  748 |   await expect(password).toBeFocused();
  749 |   await password.fill(data.demoPassword);
  750 |   const inputType = await password.getAttribute('type');
  751 |   await password.fill('');
> 752 |   expect(inputType, 'Password field type after demonstration input').toBe('password');
      |                                                                      ^ Error: Password field type after demonstration input
  753 | });
  754 | 
  755 | test('SCA-WORKER-12 mobile controls and visible images fit @mobile', async ({ page }, info) => {
  756 |   await openAddWorker(page, true);
  757 |   const geometry = await page.evaluate(() => ({
  758 |     viewport: innerWidth,
  759 |     documentWidth: document.documentElement.scrollWidth,
  760 |     controls: Array.from(document.querySelectorAll(
  761 |       '#LastNameW,#FirstNameW,#UserW,#EmailW,#PassW,#MobileW,#SaveWorker,#ClearWorker',
  762 |     )).map(element => ({
  763 |       id: element.id,
  764 |       visible: element.getClientRects().length > 0,
  765 |       right: Math.round(element.getBoundingClientRect().right),
  766 |     })),
  767 |     images: Array.from(document.images).filter(image => image.getClientRects().length > 0)
  768 |       .map(image => ({
  769 |         alt: image.alt,
  770 |         loaded: image.complete && image.naturalWidth > 0,
  771 |         proportion: image.getBoundingClientRect().width / image.getBoundingClientRect().height,
  772 |         naturalProportion: image.naturalWidth / image.naturalHeight,
  773 |       })),
  774 |     mediaCount: document.querySelectorAll('video,audio,iframe').length,
  775 |   }));
  776 |   await info.attach('mobile-worker-geometry.json', {
  777 |     body: Buffer.from(JSON.stringify(geometry, null, 2)),
  778 |     contentType: 'application/json',
  779 |   });
  780 |   expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewport);
  781 |   expect(geometry.controls).toHaveLength(8);
  782 |   for (const control of geometry.controls) {
  783 |     expect(control.visible, control.id + ' visibility').toBe(true);
  784 |     expect(control.right, control.id + ' right edge').toBeLessThanOrEqual(geometry.viewport);
  785 |   }
  786 |   expect(geometry.images.length).toBeGreaterThan(0);
  787 |   for (const image of geometry.images) {
  788 |     expect(image.loaded).toBe(true);
  789 |     expect(image.proportion).toBeCloseTo(image.naturalProportion, 1);
  790 |   }
  791 |   expect(geometry.mediaCount).toBe(0);
  792 | });
  793 | 
  794 | test('SCA-WORKER-13 field entry and Clear produce no worker write or page error', async ({ page }, info) => {
  795 |   const data = generatedData(info, 'SCA-WORKER-13');
  796 |   const errors: string[] = [];
  797 |   const failedWorkerRequests: string[] = [];
  798 |   const writes = recordWorkerWrites(page);
  799 |   page.on('pageerror', error => errors.push(error.message));
  800 |   page.on('requestfailed', request => {
  801 |     const url = new URL(request.url());
  802 |     if (workerListPath.test(url.pathname)) failedWorkerRequests.push(url.pathname);
  803 |   });
  804 |   await openAddWorker(page);
  805 |   const { fullUsername } = await enterRecordedOrder(page, data);
  806 |   await attachGenerated(info, data, fullUsername);
  807 |   await page.getByRole('button', { name: 'Clear' }).click();
  808 |   expect(writes, 'No worker write before Save').toEqual([]);
  809 |   expect(failedWorkerRequests, 'Worker list request failures').toEqual([]);
  810 |   expect(errors, 'Uncaught page errors').toEqual([]);
  811 | });
  812 | 
```