# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: posting-lot.spec.ts >> SCA-LOT-14 pending term-sheet reachability @mobile
- Location: tests/sca/seller/posting-lot-process/posting-lot.spec.ts:288:1

# Error details

```
TimeoutError: locator.click: Timeout 60000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'View My LOTS' })

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - generic [ref=f2e3]:
      - list [ref=f2e6]:
        - listitem [ref=f2e7]:
          - generic [ref=f2e8]: 
        - listitem [ref=f2e10]:
          - link [ref=f2e11] [cursor=pointer]:
            - /url: /
      - list [ref=f2e15]:
        - listitem [ref=f2e16]:
          - link [ref=f2e17] [cursor=pointer]:
            - /url: ""
        - listitem [ref=f2e19]: QA-Jomar
        - listitem [ref=f2e20]:
          - generic [ref=f2e21]: 
    - generic [ref=f2e24]:
      - generic [ref=f2e25]:
        - generic [ref=f2e26]:
          - link "Edit Yard":
            - /url: /edit_yard
          - text: Seller Dashboard
        - generic [ref=f2e28]: Units Available for Sale
        - list [ref=f2e30]:
          - listitem [ref=f2e31]: Yard
          - listitem [ref=f2e32]: "# of Units"
        - generic [ref=f2e33]:
          - list [ref=f2e35]:
            - link:
              - /url: /yard/42543
            - listitem [ref=f2e36]:
              - link "JomarTestYard" [ref=f2e37] [cursor=pointer]:
                - /url: /yard/42543
            - listitem [ref=f2e38]: "951"
          - list [ref=f2e41]:
            - link:
              - /url: /yard/42562
            - listitem [ref=f2e42]:
              - link "JomarTestYard2" [ref=f2e43] [cursor=pointer]:
                - /url: /yard/42562
            - listitem [ref=f2e44]: "454"
          - list [ref=f2e47]:
            - link:
              - /url: /yard/42604
            - listitem [ref=f2e48]:
              - link "JomarTestYard3" [ref=f2e49] [cursor=pointer]:
                - /url: /yard/42604
            - listitem [ref=f2e50]: "0"
          - list [ref=f2e53]:
            - link:
              - /url: /yard/42608
            - listitem [ref=f2e54]:
              - link "Dallas_99487" [ref=f2e55] [cursor=pointer]:
                - /url: /yard/42608
            - listitem [ref=f2e56]: "0"
        - list [ref=f2e60]:
          - listitem [ref=f2e61]: Sub Total
          - listitem [ref=f2e62]: 1,405
        - generic [ref=f2e63]:
          - text: LOTS for Sale
          - generic [ref=f2e64]:
            - checkbox "NEW" [checked]
            - generic [ref=f2e65] [cursor=pointer]
            - generic [ref=f2e66] [cursor=pointer]: NEW
        - list [ref=f2e68]:
          - listitem [ref=f2e69]: LOT
          - listitem [ref=f2e70]: "# of Units"
          - listitem [ref=f2e71]: Status
        - generic [ref=f2e72]:
          - list [ref=f2e74]:
            - link:
              - /url: /lot/9308
            - listitem [ref=f2e75]:
              - link "NRTJ" [ref=f2e76] [cursor=pointer]:
                - /url: /lot/9308
            - listitem [ref=f2e77]: "5"
            - listitem [ref=f2e78]: ACCEPTING BIDS
          - list [ref=f2e81]:
            - link:
              - /url: /lot/9307
            - listitem [ref=f2e82]:
              - link "7TM3" [ref=f2e83] [cursor=pointer]:
                - /url: /lot/9307
            - listitem [ref=f2e84]: "36"
            - listitem [ref=f2e85]: PENDING
          - list [ref=f2e88]:
            - link:
              - /url: /lot_bids/9299
            - listitem [ref=f2e89]:
              - link "R4PU" [ref=f2e90] [cursor=pointer]:
                - /url: /lot_bids/9299
            - listitem [ref=f2e91]: "5"
            - listitem [ref=f2e92]: SOLD
          - list [ref=f2e95]:
            - link:
              - /url: /lot_bids/9290
            - listitem [ref=f2e96]:
              - link "HVMD" [ref=f2e97] [cursor=pointer]:
                - /url: /lot_bids/9290
            - listitem [ref=f2e98]: "10"
            - listitem [ref=f2e99]: SOLD
          - list [ref=f2e102]:
            - link:
              - /url: /lot_bids/9287
            - listitem [ref=f2e103]:
              - link "8YLC" [ref=f2e104] [cursor=pointer]:
                - /url: /lot_bids/9287
            - listitem [ref=f2e105]: "7"
            - listitem [ref=f2e106]: SOLD
          - list [ref=f2e109]:
            - link:
              - /url: /lot_bids/9267
            - listitem [ref=f2e110]:
              - link "C39W" [ref=f2e111] [cursor=pointer]:
                - /url: /lot_bids/9267
            - listitem [ref=f2e112]: "6"
            - listitem [ref=f2e113]: SOLD
          - list [ref=f2e116]:
            - link:
              - /url: /lot/9258
            - listitem [ref=f2e117]:
              - link "HWKK" [ref=f2e118] [cursor=pointer]:
                - /url: /lot/9258
            - listitem [ref=f2e119]: "21"
            - listitem [ref=f2e120]: ACCEPTING BIDS
          - list [ref=f2e123]:
            - link:
              - /url: /lot_bids/9255
            - listitem [ref=f2e124]:
              - link "K9U7" [ref=f2e125] [cursor=pointer]:
                - /url: /lot_bids/9255
            - listitem [ref=f2e126]: "11"
            - listitem [ref=f2e127]: SOLD/PENDING
          - list [ref=f2e130]:
            - link:
              - /url: /lot_bids/9254
            - listitem [ref=f2e131]:
              - link "C3CA" [ref=f2e132] [cursor=pointer]:
                - /url: /lot_bids/9254
            - listitem [ref=f2e133]: "5"
            - listitem [ref=f2e134]: SOLD/PENDING
          - list [ref=f2e137]:
            - link:
              - /url: /lot_bids/9247
            - listitem [ref=f2e138]:
              - link "MCWP" [ref=f2e139] [cursor=pointer]:
                - /url: /lot_bids/9247
            - listitem [ref=f2e140]: "15"
            - listitem [ref=f2e141]: SOLD
          - list [ref=f2e144]:
            - link:
              - /url: /lot_bids/9240
            - listitem [ref=f2e145]:
              - link "85Q8" [ref=f2e146] [cursor=pointer]:
                - /url: /lot_bids/9240
            - listitem [ref=f2e147]: "5"
            - listitem [ref=f2e148]: SOLD
          - list [ref=f2e151]:
            - link:
              - /url: /lot_bids/9238
            - listitem [ref=f2e152]:
              - link "MMTL" [ref=f2e153] [cursor=pointer]:
                - /url: /lot_bids/9238
            - listitem [ref=f2e154]: "15"
            - listitem [ref=f2e155]: SOLD/PENDING
          - list [ref=f2e158]:
            - link:
              - /url: /lot_bids/9235
            - listitem [ref=f2e159]:
              - link "K3P3" [ref=f2e160] [cursor=pointer]:
                - /url: /lot_bids/9235
            - listitem [ref=f2e161]: "15"
            - listitem [ref=f2e162]: SOLD/PENDING
          - list [ref=f2e165]:
            - link:
              - /url: /lot_bids/9234
            - listitem [ref=f2e166]:
              - link "A4N9" [ref=f2e167] [cursor=pointer]:
                - /url: /lot_bids/9234
            - listitem [ref=f2e168]: "3"
            - listitem [ref=f2e169]: SOLD
          - list [ref=f2e172]:
            - link:
              - /url: /lot/9233
            - listitem [ref=f2e173]:
              - link "C868" [ref=f2e174] [cursor=pointer]:
                - /url: /lot/9233
            - listitem [ref=f2e175]: "10"
            - listitem [ref=f2e176]: ACCEPTING BIDS
          - list [ref=f2e179]:
            - link:
              - /url: /lot_bids/9076
            - listitem [ref=f2e180]:
              - link "WCHQ" [ref=f2e181] [cursor=pointer]:
                - /url: /lot_bids/9076
            - listitem [ref=f2e182]: "23"
            - listitem [ref=f2e183]: SOLD
          - list [ref=f2e186]:
            - link:
              - /url: /lot/8860
            - listitem [ref=f2e187]:
              - link "F8CM" [ref=f2e188] [cursor=pointer]:
                - /url: /lot/8860
            - listitem [ref=f2e189]: "12"
            - listitem [ref=f2e190]: PENDING
          - list [ref=f2e193]:
            - link:
              - /url: /lot/8859
            - listitem [ref=f2e194]:
              - link "C4C7" [ref=f2e195] [cursor=pointer]:
                - /url: /lot/8859
            - listitem [ref=f2e196]: "0"
            - listitem [ref=f2e197]: PENDING
          - list [ref=f2e200]:
            - link:
              - /url: /lot/8343
            - listitem [ref=f2e201]:
              - link "843W" [ref=f2e202] [cursor=pointer]:
                - /url: /lot/8343
            - listitem [ref=f2e203]: "0"
            - listitem [ref=f2e204]: PENDING
          - list [ref=f2e207]:
            - link:
              - /url: /lot/8315
            - listitem [ref=f2e208]:
              - link "KKYC" [ref=f2e209] [cursor=pointer]:
                - /url: /lot/8315
            - listitem [ref=f2e210]: "8"
            - listitem [ref=f2e211]: PENDING
        - list [ref=f2e215]:
          - listitem [ref=f2e216]: Sub Total
          - listitem [ref=f2e217]: "212"
        - list [ref=f2e220]:
          - listitem [ref=f2e221]: Grand Total
          - listitem [ref=f2e222]: 1,617
      - generic [ref=f2e223]:
        - list:
          - listitem [ref=f2e224]: S 03 © 2026 ScrapCATapp
  - text:     
```

# Test source

```ts
  41  |     return response.request().method() === method && pathname.test(url.pathname)
  42  |       && url.hostname.endsWith('scrapcatapp.com');
  43  |   });
  44  | }
  45  | 
  46  | function recordWrites(page: Page): string[] {
  47  |   const writes: string[] = [];
  48  |   page.on('request', request => {
  49  |     const url = new URL(request.url());
  50  |     if (url.hostname.endsWith('scrapcatapp.com') && !['GET', 'HEAD', 'OPTIONS'].includes(request.method())
  51  |       && !url.pathname.startsWith('/cdn-cgi/rum') && !url.pathname.endsWith('/signin')) {
  52  |       writes.push(request.method() + ' ' + url.pathname);
  53  |     }
  54  |   });
  55  |   return writes;
  56  | }
  57  | 
  58  | async function fillSecret(field: Locator, value: string) {
  59  |   await field.evaluate((element, text) => {
  60  |     const input = element as HTMLInputElement;
  61  |     const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  62  |     setter?.call(input, text);
  63  |     input.dispatchEvent(new Event('input', { bubbles: true }));
  64  |     input.dispatchEvent(new Event('change', { bubbles: true }));
  65  |   }, value);
  66  | }
  67  | 
  68  | async function signInAsSeller(page: Page) {
  69  |   await page.goto('/');
  70  |   await page.waitForFunction(() => {
  71  |     const app = window as typeof window & {
  72  |       jQuery?: { _data: (element: Element, key: string) => { click?: unknown[] } | undefined };
  73  |     };
  74  |     const button = document.querySelector('#SignInButton');
  75  |     return document.readyState === 'complete' && button
  76  |       && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
  77  |   }, undefined, { timeout: 60_000 });
  78  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  79  |   await fillSecret(page.getByRole('textbox', { name: 'Username' }), process.env.SCA_USERNAME!);
  80  |   await fillSecret(page.getByPlaceholder('Password', { exact: true }), process.env.SCA_PASSWORD!);
  81  |   const [signIn] = await Promise.all([
  82  |     responseFor(page, 'POST', /^\/api\/web\/signin$/),
  83  |     page.getByRole('button', { name: /Log in/ }).click(),
  84  |   ]);
  85  |   expect(signIn.status(), 'Seller sign-in HTTP status').toBe(200);
  86  |   await expect(page).toHaveURL(/\/account_selection$/);
  87  |   await page.getByText('Seller Account', { exact: true }).filter({ visible: true }).click();
  88  |   await expect(page).toHaveURL(/\/dashboard$/);
  89  |   await expect(page.locator('#DashboardSpan')).toContainText('Seller Dashboard');
  90  | }
  91  | 
  92  | async function openCreateLot(page: Page, direct = false) {
  93  |   await signInAsSeller(page);
  94  |   const ready = responseFor(page, 'GET', readyPath);
  95  |   if (direct) await page.goto('/create_lot');
  96  |   else await page.getByRole('link', { name: 'Create a LOT' }).click();
  97  |   await expect(page).toHaveURL(/\/create_lot$/);
  98  |   const response = await ready;
  99  |   expect(response.status(), 'Ready-for-sale listing HTTP status').toBe(200);
  100 |   await expect(page.getByText('List of Closed Boxes Ready for Sale:')).toBeVisible();
  101 |   return response;
  102 | }
  103 | 
  104 | function readyCheckboxes(page: Page) {
  105 |   return page.locator('input[name="BRFS_check"]');
  106 | }
  107 | 
  108 | function generatedToken(info: TestInfo, purpose: string) {
  109 |   const runId = process.env.SCA_LOT_RUN_ID;
  110 |   if (!runId) throw new Error('SCA_LOT_RUN_ID is unavailable.');
  111 |   return createHash('sha256')
  112 |     .update([runId, info.project.name, info.testId, purpose].join(':'))
  113 |     .digest('hex').slice(0, 12);
  114 | }
  115 | 
  116 | async function randomReadyBox(page: Page, info: TestInfo) {
  117 |   const candidates = page.locator('input[name="BRFS_check"]:enabled:visible');
  118 |   await expect(candidates.first()).toBeVisible();
  119 |   const count = await candidates.count();
  120 |   const index = Number.parseInt(generatedToken(info, 'ready-box').slice(0, 8), 16) % count;
  121 |   const checkbox = candidates.nth(index);
  122 |   await expect(checkbox).toBeVisible();
  123 |   const code = (await checkbox.locator('xpath=ancestor::ul[1]/li[2]').innerText()).trim();
  124 |   expect(code, 'Ready box code').not.toBe('');
  125 |   await info.attach('generated-ready-box-selection.json', {
  126 |     body: Buffer.from(JSON.stringify({
  127 |       runId: process.env.SCA_LOT_RUN_ID,
  128 |       selectionToken: generatedToken(info, 'ready-box'),
  129 |       candidateCount: count,
  130 |       selectedIndex: index,
  131 |       source: 'visible enabled ready-for-sale checkbox; no lot POST',
  132 |     })),
  133 |     contentType: 'application/json',
  134 |   });
  135 |   return { checkbox, code };
  136 | }
  137 | 
  138 | async function openPendingLot(page: Page, alreadySignedIn = false) {
  139 |   if (!alreadySignedIn) await signInAsSeller(page);
  140 |   if (alreadySignedIn) await page.goto('/edit_lot');
> 141 |   else await page.getByRole('link', { name: 'View My LOTS' }).click();
      |                                                               ^ TimeoutError: locator.click: Timeout 60000ms exceeded.
  142 |   await expect(page).toHaveURL(/\/edit_lot$/);
  143 |   const pending = page.getByRole('row').filter({
  144 |     has: page.getByRole('cell', { name: 'PENDING', exact: true }),
  145 |   }).first();
  146 |   await expect(page.getByRole('columnheader', { name: /Status/ }).first()).toBeVisible();
  147 |   await expect(page.locator('table').last().getByRole('row').nth(1)).toBeVisible();
  148 |   test.skip(await pending.count() === 0,
  149 |     'Blocked: this seller has no pending lot available for read-only inspection.');
  150 |   await pending.getByRole('link').first().click();
  151 |   await expect(page).toHaveURL(/\/lot\/\d+$/);
  152 |   await expect(page.getByText('(PENDING)', { exact: true })).toBeVisible();
  153 | }
  154 | 
  155 | test('SCA-LOT-01 seller entry and Create a LOT navigation', async ({ page }) => {
  156 |   // Arrange: beforeEach validates the authorized seller environment.
  157 |   // Act: follow the recorded navigation.
  158 |   await openCreateLot(page);
  159 |   // Assert: both the page and seller navigation rendered.
  160 |   await expect(page.getByText('Create LOT for Sale')).toBeVisible();
  161 |   await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).toBeVisible();
  162 | });
  163 | 
  164 | test('SCA-LOT-02 ready box rows and displayed totals', async ({ page }) => {
  165 |   // Arrange/Act: capture the listing request before navigating.
  166 |   const response = await openCreateLot(page);
  167 |   const boxes = readyCheckboxes(page);
  168 |   await expect(boxes.first()).toBeVisible();
  169 |   const totals = await boxes.evaluateAll(inputs => {
  170 |     const rows = inputs.map(input => input.closest('ul')?.querySelectorAll(':scope > li') ?? []);
  171 |     const number = (value: string | null | undefined) => Number((value ?? '').replace(/[^0-9.-]/g, '')) || 0;
  172 |     return {
  173 |       count: rows.length,
  174 |       units: rows.reduce((sum, cells) => sum + number(cells[3]?.textContent), 0),
  175 |       feu: rows.reduce((sum, cells) => sum + number(cells[4]?.textContent), 0),
  176 |     };
  177 |   });
  178 |   const totalRow = page.locator('ul').filter({ has: page.locator('li').filter({ hasText: /^Total$/ }) })
  179 |     .filter({ hasText: String(totals.count) }).first();
  180 |   await expect(totalRow).toBeVisible();
  181 |   const cells = await totalRow.locator(':scope > li').allInnerTexts();
  182 |   expect(Number(cells[1]), 'Displayed box total').toBe(totals.count);
  183 |   expect(Number(cells[3]), 'Displayed unit total').toBe(totals.units);
  184 |   expect(Number(cells[4]), 'Displayed FEU total').toBeCloseTo(totals.feu, 2);
  185 |   // Response-body field mapping was unavailable in MCP exploration.
  186 |   expect(response.ok()).toBe(true);
  187 | });
  188 | 
  189 | test('SCA-LOT-03 selecting and removing a box updates the local list', async ({ page }, info) => {
  190 |   await openCreateLot(page);
  191 |   const { checkbox, code } = await randomReadyBox(page, info);
  192 |   const writes = recordWrites(page);
  193 |   await checkbox.check();
  194 |   await expect(checkbox).toBeChecked();
  195 |   await expect(page.getByText(code, { exact: true })).toHaveCount(2);
  196 |   await checkbox.uncheck();
  197 |   await expect(checkbox).not.toBeChecked();
  198 |   await expect(page.getByText(code, { exact: true })).toHaveCount(1);
  199 |   expect(writes, 'Selection must not write lot data').toEqual([]);
  200 | });
  201 | 
  202 | test('SCA-LOT-04 empty selection does not create a lot', async ({ page }, info) => {
  203 |   await openCreateLot(page);
  204 |   await expect(readyCheckboxes(page).first()).not.toBeChecked();
  205 |   const writes = recordWrites(page);
  206 |   await page.getByRole('button', { name: /Specify LOT Terms and Post on/ }).click();
  207 |   await expect(page).toHaveURL(/\/create_lot$/);
  208 |   expect(writes, 'Empty selection must not create a lot').toEqual([]);
  209 |   const dialog = page.getByRole('dialog');
  210 |   if (await dialog.isVisible()) {
  211 |     info.annotations.push({ type: 'observation', description: 'Empty selection opened a dialog: ' +
  212 |       (await dialog.innerText()).replace(/\s+/g, ' ').slice(0, 180) });
  213 |   }
  214 | });
  215 | 
  216 | test('SCA-LOT-05 create confirmation can be dismissed safely', async ({ page }, info) => {
  217 |   await openCreateLot(page);
  218 |   const { checkbox, code } = await randomReadyBox(page, info);
  219 |   await checkbox.check();
  220 |   const writes = recordWrites(page);
  221 |   await page.getByRole('button', { name: /Specify LOT Terms and Post on/ }).click();
  222 |   const dialog = page.getByRole('dialog', { name: 'Create a LOT' });
  223 |   await expect(dialog).toBeVisible();
  224 |   await expect(dialog.getByRole('button', { name: 'Save and Go to Term Sheet' })).toBeVisible();
  225 |   await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  226 |   await expect(dialog).toBeHidden();
  227 |   await expect(page).toHaveURL(/\/create_lot$/);
  228 |   await expect(checkbox).toBeChecked();
  229 |   await expect(page.getByText(code, { exact: true })).toHaveCount(2);
  230 |   expect(writes, 'Cancel must not create a lot').toEqual([]);
  231 | });
  232 | 
  233 | test('SCA-LOT-12 Cancel LOT dialog can be dismissed safely', async ({ page }, info) => {
  234 |   await openPendingLot(page);
  235 |   const writes = recordWrites(page);
  236 |   await page.getByRole('button', { name: /Click Here for More Options/ }).click();
  237 |   await page.getByRole('listitem').filter({ hasText: 'Cancel LOT' }).click();
  238 |   const dialog = page.getByRole('dialog', { name: 'Cancel LOT' });
  239 |   await expect(dialog).toBeVisible();
  240 |   const reason = dialog.getByRole('textbox');
  241 |   await expect(reason).toBeVisible();
```