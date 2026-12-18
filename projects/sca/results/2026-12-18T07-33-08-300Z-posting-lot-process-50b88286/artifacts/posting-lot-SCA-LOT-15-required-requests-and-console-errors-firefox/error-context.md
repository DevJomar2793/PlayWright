# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: posting-lot.spec.ts >> SCA-LOT-15 required requests and console errors
- Location: tests/sca/seller/posting-lot-process/posting-lot.spec.ts:286:1

# Error details

```
Error: No uncaught page errors

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "NetworkError when attempting to fetch resource.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - generic [ref=f3e2]:
    - generic [ref=f3e3]:
      - generic [ref=f3e4]:
        - list [ref=f3e6]:
          - listitem [ref=f3e7]:
            - generic [ref=f3e8]: 
          - listitem [ref=f3e10]:
            - link [ref=f3e11] [cursor=pointer]:
              - /url: /
        - generic [ref=f3e13] [cursor=pointer]: Click for More Quick Links
      - generic [ref=f3e14]:
        - generic [ref=f3e15]:
          - generic [ref=f3e16]: "Platinum: $1,326 ( +55 ) | Palladium: $909 ( +56 ) | Rhodium: $7,950 ( +0 )"
          - generic [ref=f3e17]: Click Here for Previous Prices
        - list [ref=f3e19]:
          - listitem [ref=f3e20]:
            - link [ref=f3e21] [cursor=pointer]:
              - /url: /dashboard
          - listitem [ref=f3e23]: QA-Jomar
          - listitem [ref=f3e24]:
            - generic [ref=f3e25]: 
    - generic [ref=f3e27]:
      - list [ref=f3e29]:
        - listitem [ref=f3e30] [cursor=pointer]:
          - link "Dashboard" [ref=f3e31]:
            - /url: /dashboard
        - listitem [ref=f3e36] [cursor=pointer]:
          - link "Marketplace" [ref=f3e37]:
            - /url: /mp/marketplace
        - listitem [ref=f3e42] [cursor=pointer]:
          - link "Create a LOT" [ref=f3e43]:
            - /url: ""
        - listitem [ref=f3e48] [cursor=pointer]:
          - link "View My LOTS" [ref=f3e49]:
            - /url: /edit_lot
        - listitem [ref=f3e54] [cursor=pointer]:
          - generic [ref=f3e55]: LOT Documents
        - listitem [ref=f3e60] [cursor=pointer]:
          - link "View Buyer Bids" [ref=f3e61]:
            - /url: /bids
        - listitem [ref=f3e66] [cursor=pointer]:
          - generic [ref=f3e67]: View Specific Box#
        - listitem [ref=f3e72] [cursor=pointer]:
          - generic [ref=f3e73]: View Boxes
        - listitem
        - listitem [ref=f3e81] [cursor=pointer]:
          - generic [ref=f3e82]: Box Audit
        - listitem [ref=f3e87] [cursor=pointer]:
          - generic [ref=f3e88]: Create a Box
        - listitem [ref=f3e93] [cursor=pointer]:
          - generic [ref=f3e94]: Delete a Unit/Box
        - listitem [ref=f3e99] [cursor=pointer]:
          - generic [ref=f3e100]: Seller Reports
        - listitem
        - listitem [ref=f3e108] [cursor=pointer]:
          - generic [ref=f3e109]: Recent Comments
        - listitem [ref=f3e114] [cursor=pointer]:
          - link "Add/Edit Yard Info" [ref=f3e115]:
            - /url: /edit_yard
        - listitem [ref=f3e120] [cursor=pointer]:
          - link "Edit Workers" [ref=f3e121]:
            - /url: /edit_worker
        - listitem [ref=f3e126] [cursor=pointer]:
          - generic [ref=f3e127]: Sign Out
      - generic [ref=f3e132]:
        - generic [ref=f3e133]:
          - generic [ref=f3e134]:
            - generic [ref=f3e135]: Create LOT for Sale 
            - generic [ref=f3e136]: "List of Closed Boxes Ready for Sale:"
            - list [ref=f3e138]:
              - listitem [ref=f3e139]: "#"
              - listitem [ref=f3e140]: Box/QR Code
              - listitem [ref=f3e141]: Yard
              - listitem [ref=f3e142]: "# of Units"
              - listitem [ref=f3e143]: FEU
              - listitem [ref=f3e144]: AppraisalValue
              - listitem [ref=f3e145]: Click Box to add to LOT
            - generic [ref=f3e146]:
              - list [ref=f3e148]:
                - listitem [ref=f3e149]: "1"
                - listitem [ref=f3e150]: D8LRT
                - listitem [ref=f3e151]: JomarTestYard
                - listitem [ref=f3e152]: "5"
                - listitem [ref=f3e153]: "5.00"
                - listitem [ref=f3e154]: $0.00
                - listitem [ref=f3e155]:
                  - checkbox [ref=f3e156]
              - list [ref=f3e159]:
                - listitem [ref=f3e160]: "2"
                - listitem [ref=f3e161]: ECV7Q
                - listitem [ref=f3e162]: JomarTestYard
                - listitem [ref=f3e163]: "2"
                - listitem [ref=f3e164]: "0.75"
                - listitem [ref=f3e165]: $0.00
                - listitem [ref=f3e166]:
                  - checkbox [ref=f3e167]
              - list [ref=f3e170]:
                - listitem [ref=f3e171]: "3"
                - listitem [ref=f3e172]: D5HMH
                - listitem [ref=f3e173]: JomarTestYard
                - listitem [ref=f3e174]: "5"
                - listitem [ref=f3e175]: "2.75"
                - listitem [ref=f3e176]: $0.00
                - listitem [ref=f3e177]:
                  - checkbox [checked] [ref=f3e178]
              - list [ref=f3e181]:
                - listitem [ref=f3e182]: "4"
                - listitem [ref=f3e183]: TPQ7P
                - listitem [ref=f3e184]: JomarTestYard
                - listitem [ref=f3e185]: "3"
                - listitem [ref=f3e186]: "0.75"
                - listitem [ref=f3e187]: $0.00
                - listitem [ref=f3e188]:
                  - checkbox [ref=f3e189]
            - list [ref=f3e193]:
              - listitem [ref=f3e194]: Total
              - listitem [ref=f3e195]: "4"
              - listitem
              - listitem [ref=f3e196]: "15"
              - listitem [ref=f3e197]: "9.25"
              - listitem [ref=f3e198]: $0.00
              - listitem
          - generic [ref=f3e200]:
            - generic [ref=f3e201]:
              - link "Cancel LOT":
                - /url: /dashboard
              - button "Specify LOT Terms and Post on ScrapCATapp Marketplace" [ref=f3e203] [cursor=pointer]: Specify LOT Terms and Poston ScrapCATapp Marketplace
              - button "Award this LOT to a NON-ScrapCATapp Buyer" [ref=f3e204] [cursor=pointer]: Award this LOT to aNON-ScrapCATapp Buyer
            - generic [ref=f3e205]: "Selected Boxes for LOT: RWND"
            - list [ref=f3e207]:
              - listitem [ref=f3e208]: "#"
              - listitem [ref=f3e209]: Box/QR Code
              - listitem [ref=f3e210]: Yard
              - listitem [ref=f3e211]: "# of Units"
              - listitem [ref=f3e212]: FEU
              - listitem [ref=f3e213]: AppraisalValue
            - list [ref=f3e217]:
              - listitem [ref=f3e218]: "1"
              - listitem [ref=f3e219]: D5HMH
              - listitem [ref=f3e220]: JomarTestYard
              - listitem [ref=f3e221]: "5"
              - listitem [ref=f3e222]: "2.75"
              - listitem [ref=f3e223]: $0.00
            - list [ref=f3e227]:
              - listitem [ref=f3e228]: Total
              - listitem [ref=f3e229]: "1"
              - listitem
              - listitem [ref=f3e230]: "5"
              - listitem [ref=f3e231]: "2.75"
              - listitem [ref=f3e232]: $0.00
        - generic [ref=f3e234]:
          - list:
            - listitem [ref=f3e235]: S 20 © 2026 ScrapCATapp
  - text:     
```

# Test source

```ts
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
  242 |   const marker = 'QA automation cancellation ' + generatedToken(info, 'cancel-reason');
  243 |   await reason.fill(marker);
  244 |   await expect(reason).toHaveValue(marker);
  245 |   await info.attach('generated-cancel-reason.json', {
  246 |     body: Buffer.from(JSON.stringify({
  247 |       runId: process.env.SCA_LOT_RUN_ID, marker, submitted: false,
  248 |     })),
  249 |     contentType: 'application/json',
  250 |   });
  251 |   await expect(dialog.getByRole('button', { name: 'Cancel LOT', exact: true })).toBeVisible();
  252 |   await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  253 |   await expect(dialog).toBeHidden();
  254 |   await expect(page.getByText('(PENDING)', { exact: true })).toBeVisible();
  255 |   expect(writes, 'Dismissal must not cancel a lot').toEqual([]);
  256 | });
  257 | 
  258 | test('SCA-LOT-14 visible resources and mobile reachability @mobile', async ({ page }) => {
  259 |   await openCreateLot(page, true);
  260 |   const visuals = await page.evaluate(() => ({
  261 |     viewport: innerWidth,
  262 |     width: document.documentElement.scrollWidth,
  263 |     images: Array.from(document.images).filter(image => image.getClientRects().length > 0)
  264 |       .map(image => ({
  265 |         loaded: image.complete && image.naturalWidth > 0,
  266 |         proportion: image.getBoundingClientRect().width / image.getBoundingClientRect().height,
  267 |         nativeProportion: image.naturalWidth / image.naturalHeight,
  268 |       })),
  269 |     media: document.querySelectorAll('video,audio,iframe').length,
  270 |   }));
  271 |   expect(visuals.width, 'Document must fit viewport').toBeLessThanOrEqual(visuals.viewport);
  272 |   expect(visuals.images.length, 'At least one visible image').toBeGreaterThan(0);
  273 |   for (const image of visuals.images) {
  274 |     expect(image.loaded, 'Visible image must load').toBe(true);
  275 |     expect(image.proportion, 'Image proportion').toBeCloseTo(image.nativeProportion, 1);
  276 |   }
  277 |   expect(visuals.media, 'No embedded media was observed in this flow').toBe(0);
  278 |   await expect(readyCheckboxes(page).first()).toBeVisible();
  279 |   await expect(page.getByRole('button', { name: /Specify LOT Terms and Post on/ })).toBeVisible();
  280 |   await openPendingLot(page, true);
  281 |   await expect(page.locator('#bidstarts')).toBeVisible();
  282 |   const termWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  283 |   expect(termWidth, 'Pending term sheet must fit viewport').toBeLessThanOrEqual(visuals.viewport);
  284 | });
  285 | 
  286 | test('SCA-LOT-15 required requests and console errors', async ({ page }, info) => {
  287 |   const errors: string[] = [];
  288 |   const failed: string[] = [];
  289 |   page.on('pageerror', error => errors.push(error.message));
  290 |   page.on('requestfailed', request => {
  291 |     const url = new URL(request.url());
  292 |     if (readyPath.test(url.pathname)) failed.push(url.pathname);
  293 |   });
  294 |   await openCreateLot(page);
  295 |   const { checkbox } = await randomReadyBox(page, info);
  296 |   await checkbox.check();
  297 |   await page.getByRole('button', { name: /Specify LOT Terms and Post on/ }).click();
  298 |   await expect(page.getByRole('dialog', { name: 'Create a LOT' })).toBeVisible();
  299 |   await page.getByRole('dialog', { name: 'Create a LOT' })
  300 |     .getByRole('button', { name: 'Cancel', exact: true }).click();
> 301 |   expect(errors, 'No uncaught page errors').toEqual([]);
      |                                             ^ Error: No uncaught page errors
  302 |   expect(failed, 'Ready-box request did not fail').toEqual([]);
  303 | });
  304 | 
```