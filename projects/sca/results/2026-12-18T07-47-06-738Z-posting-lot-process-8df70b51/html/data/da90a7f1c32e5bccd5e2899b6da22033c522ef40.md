# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: posting-lot.spec.ts >> SCA-LOT-14 create-lot resources and action reachability @mobile
- Location: tests/sca/seller/posting-lot-process/posting-lot.spec.ts:258:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /Specify LOT Terms and Post on/ })
Expected: visible
Timeout: 60000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: /Specify LOT Terms and Post on/ }) with timeout 60000ms
  - waiting for getByRole('button', { name: /Specify LOT Terms and Post on/ })

```

```yaml
- list:
  - listitem: 
  - listitem:
    - link:
      - /url: /
      - img
- list:
  - listitem:
    - link:
      - /url: https://www-test.scrapcatapp.com/dashboard
      - img
  - listitem: QA-Jomar
  - listitem: 
- text: "Create LOT for Sale  List of Closed Boxes Ready for Sale:"
- list:
  - listitem: "#"
  - listitem: Box/ QR Code
  - listitem: "# of Units"
  - listitem: Click Box to add to LOT
- list:
  - listitem: "1"
  - listitem: D8LRT
  - listitem: "5"
  - listitem:
    - checkbox
- list:
  - listitem: "2"
  - listitem: ECV7Q
  - listitem: "2"
  - listitem:
    - checkbox
- list:
  - listitem: "3"
  - listitem: D5HMH
  - listitem: "5"
  - listitem:
    - checkbox
- list:
  - listitem: "4"
  - listitem: TPQ7P
  - listitem: "3"
  - listitem:
    - checkbox
- list:
  - listitem: Total
  - listitem: "4"
  - listitem: "15"
  - listitem
- text: "Selected Boxes for LOT: V9WA"
- list:
  - listitem: "#"
  - listitem: Box/ QR Code
  - listitem: "# of Units"
- list:
  - listitem: Total
  - listitem: "0"
  - listitem: "0"
- list:
  - listitem: S 20 © 2026 ScrapCATapp
```

# Test source

```ts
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
  242 |   const marker = 'QA automation cancellation ' + generatedToken(info, 'cancel-reason');
  243 |   await reason.fill(marker);
  244 |   await expect(reason).toHaveText(marker);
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
  258 | test('SCA-LOT-14 create-lot resources and action reachability @mobile', async ({ page }) => {
  259 |   await openCreateLot(page, true);
  260 |   const notice = page.getByRole('dialog', { name: 'ScrapCATapp Info' });
  261 |   if (await notice.isVisible()) {
  262 |     await expect(notice).toContainText('Optimized for Chrome');
  263 |     await notice.getByRole('button', { name: 'Ok' }).click();
  264 |     await expect(notice).toBeHidden();
  265 |   }
  266 |   const visuals = await page.evaluate(() => ({
  267 |     viewport: innerWidth,
  268 |     width: document.documentElement.scrollWidth,
  269 |     images: Array.from(document.images).filter(image => image.getClientRects().length > 0)
  270 |       .map(image => ({
  271 |         loaded: image.complete && image.naturalWidth > 0,
  272 |         proportion: image.getBoundingClientRect().width / image.getBoundingClientRect().height,
  273 |         nativeProportion: image.naturalWidth / image.naturalHeight,
  274 |       })),
  275 |     media: document.querySelectorAll('video,audio,iframe').length,
  276 |   }));
  277 |   expect(visuals.width, 'Document must fit viewport').toBeLessThanOrEqual(visuals.viewport);
  278 |   expect(visuals.images.length, 'At least one visible image').toBeGreaterThan(0);
  279 |   for (const image of visuals.images) {
  280 |     expect(image.loaded, 'Visible image must load').toBe(true);
  281 |     expect(image.proportion, 'Image proportion').toBeCloseTo(image.nativeProportion, 1);
  282 |   }
  283 |   expect(visuals.media, 'No embedded media was observed in this flow').toBe(0);
  284 |   await expect(readyCheckboxes(page).first()).toBeVisible();
> 285 |   await expect(page.getByRole('button', { name: /Specify LOT Terms and Post on/ })).toBeVisible();
      |                                                                                     ^ Error: expect(locator).toBeVisible() failed
  286 | });
  287 | 
  288 | test('SCA-LOT-14 pending term-sheet reachability @mobile', async ({ page }) => {
  289 |   await openPendingLot(page);
  290 |   await expect(page.locator('#bidstarts')).toBeVisible();
  291 |   const geometry = await page.evaluate(() => ({
  292 |     viewport: innerWidth,
  293 |     documentWidth: document.documentElement.scrollWidth,
  294 |   }));
  295 |   expect(geometry.documentWidth, 'Pending term sheet must fit viewport')
  296 |     .toBeLessThanOrEqual(geometry.viewport);
  297 | });
  298 | 
  299 | test('SCA-LOT-15 required requests and console errors', async ({ page }, info) => {
  300 |   const errors: string[] = [];
  301 |   const failed: string[] = [];
  302 |   page.on('pageerror', error => errors.push(error.message));
  303 |   page.on('requestfailed', request => {
  304 |     const url = new URL(request.url());
  305 |     if (readyPath.test(url.pathname)) failed.push(url.pathname);
  306 |   });
  307 |   await openCreateLot(page);
  308 |   const { checkbox } = await randomReadyBox(page, info);
  309 |   await checkbox.check();
  310 |   await page.getByRole('button', { name: /Specify LOT Terms and Post on/ }).click();
  311 |   await expect(page.getByRole('dialog', { name: 'Create a LOT' })).toBeVisible();
  312 |   await page.getByRole('dialog', { name: 'Create a LOT' })
  313 |     .getByRole('button', { name: 'Cancel', exact: true }).click();
  314 |   expect(errors, 'No uncaught page errors').toEqual([]);
  315 |   expect(failed, 'Ready-box request did not fail').toEqual([]);
  316 | });
  317 | 
```