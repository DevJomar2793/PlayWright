# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: seller-dashboard.spec.ts >> Seller Dashboard desktop >> SCA-SELLER-08 NEW and OLD switch reloads the lot list independently of yards
- Location: tests/sca/seller-dashboard/seller-dashboard.spec.ts:301:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#DashboardSpanLabel_b label.switch-dashboard')
Expected: "NEW"
Received: "OLDNEW"
Timeout:  60000ms

Call log:
  - Expect "toHaveText" locator('#DashboardSpanLabel_b label.switch-dashboard') with timeout 60000ms
  - waiting for locator('#DashboardSpanLabel_b label.switch-dashboard')
    122 × locator resolved to <label class="switch-dashboard">…</label>
        - unexpected value "OLDNEW"

```

```yaml
- checkbox "NEW" [checked]
- text: NEW
```

# Test source

```ts
  206 |   const key = (value: unknown) => String(value ?? '').trim().toLowerCase();
  207 |   const byId = new Map(options.entries.map(entry => [key(entry[options.identity]), entry]));
  208 |   test.skip(byId.has('') || byId.size !== options.entries.length,
  209 |     'Blocked — fixture contains missing or ambiguous record identifiers.');
  210 |   const cells = [options.identityCell, ...options.metrics.map(metric => metric.cell)];
  211 |   if (options.statusCell) cells.push(options.statusCell);
  212 | 
  213 |   await expect.poll(async () => {
  214 |     const rows = await rowValues(page.locator(options.rows), cells);
  215 |     const errors = { identities: 0, fields: 0, statuses: 0, subtotals: 0 };
  216 |     const seen = new Set<string>();
  217 |     for (const [identity, ...values] of rows) {
  218 |       const id = key(identity);
  219 |       const entry = byId.get(id);
  220 |       if (!entry || seen.has(id)) {
  221 |         errors.identities++;
  222 |         continue;
  223 |       }
  224 |       seen.add(id);
  225 |       for (const [index, metric] of options.metrics.entries()) {
  226 |         const expected = comparableNumber(entry[metric.key]);
  227 |         const shown = values[index];
  228 |         if (metric.blankZero && shown === '' && expected === 0) continue;
  229 |         if (!sameAmount(comparableNumber(shown), expected)) errors.fields++;
  230 |       }
  231 |       const status = statusLabels.get(String(entry.Status));
  232 |       if (options.statusCell && status && values.at(-1)?.toUpperCase() !== status) errors.statuses++;
  233 |     }
  234 |     errors.identities += byId.size - seen.size;
  235 |     const [totals] = await rowValues(page.locator(options.subtotal), options.metrics.map(metric => metric.total));
  236 |     for (const [index, metric] of options.metrics.entries()) {
  237 |       const expected = options.entries.reduce((sum, entry) => sum + comparableNumber(entry[metric.key]), 0);
  238 |       if (!sameAmount(comparableNumber(totals?.[index]), expected)) errors.subtotals++;
  239 |     }
  240 |     return errors;
  241 |   }, { message: 'Record identifiers, fields, statuses and subtotals reconcile with the API' })
  242 |     .toEqual({ identities: 0, fields: 0, statuses: 0, subtotals: 0 });
  243 | }
  244 | 
  245 | test.describe('Seller Dashboard desktop', () => {
  246 |   test.use({ viewport: { width: 1440, height: 900 } });
  247 | 
  248 |   test('SCA-SELLER-01 configured seller reaches account selection', async ({ page }) => {
  249 |     await reachSellerSelection(page, false);
  250 |   });
  251 | 
  252 |   test('SCA-SELLER-02 seller selection loads the dashboard shell', async ({ page }) => {
  253 |     await reachSellerSelection(page, true);
  254 |     await selectSeller(page);
  255 |   });
  256 | 
  257 |   test('SCA-SELLER-03 sidebar links are actionable and point to the expected routes', async ({ page }) => {
  258 |     await reachSellerSelection(page, true);
  259 |     await selectSeller(page);
  260 |     const sidebar = page.locator('#Sidebar');
  261 |     const links = [
  262 |       ['Dashboard', '/dashboard'], ['Marketplace', '/mp/marketplace'], ['Create a LOT', '/create_lot'],
  263 |       ['View My LOTS', '/edit_lot'], ['Edit Workers', '/edit_worker'],
  264 |     ];
  265 |     for (const [name, href] of links) {
  266 |       const link = sidebar.getByRole('link', { name, exact: true });
  267 |       await expect(link).toBeVisible();
  268 |       await expect(link).toHaveAttribute('href', href);
  269 |       await link.click({ trial: true });
  270 |     }
  271 |   });
  272 | 
  273 |   test('SCA-SELLER-04 populated dashboard displays the expected section headings and columns', async ({ page }) => {
  274 |     await openLoadedDashboard(page);
  275 |     await assertHeaders(page, yardHeaders, lotHeaders);
  276 |   });
  277 | 
  278 |   test('SCA-SELLER-07 loaded records and totals reconcile with dashboard APIs', async ({ page }) => {
  279 |     const { yards, lots } = await openLoadedDashboard(page);
  280 |     await compareRecords(page, {
  281 |       rows: yardRows, subtotal: yardSubtotal, identity: 'yard_city_nickname',
  282 |       identityCell: '.DashboardReference', entries: yards, metrics: yardMetrics,
  283 |     });
  284 |     await compareRecords(page, {
  285 |       rows: lotRows, subtotal: lotSubtotal, identity: 'LotCode', identityCell: '.DashboardReference_LFS',
  286 |       entries: lots, metrics: lotMetrics, statusCell: '.DashboardAppraiseStatus_b',
  287 |     });
  288 | 
  289 |     const metrics = [lotMetrics[0], lotMetrics[1], lotMetrics[3], lotMetrics[4]];
  290 |     await expect.poll(async () => {
  291 |       const [yard, lot, combined] = await Promise.all([
  292 |         rowValues(page.locator(yardSubtotal), yardMetrics.slice(0, 2).map(metric => metric.total)),
  293 |         rowValues(page.locator(lotSubtotal), metrics.map(metric => metric.total)),
  294 |         rowValues(page.locator(grandTotal), metrics.map(metric => metric.total)),
  295 |       ]);
  296 |       return metrics.every((_, index) => sameAmount(comparableNumber(combined[0]?.[index]),
  297 |         comparableNumber(lot[0]?.[index]) + (index < 2 ? comparableNumber(yard[0]?.[index]) : 0)));
  298 |     }, { message: 'Combined box, unit, sold amount and bid totals reconcile' }).toBe(true);
  299 |   });
  300 | 
  301 |   test('SCA-SELLER-08 NEW and OLD switch reloads the lot list independently of yards', async ({ page }) => {
  302 |     const { yards } = await openLoadedDashboard(page);
  303 |     const label = switchLabel(page);
  304 |     const checkbox = label.locator('input[type="checkbox"]');
  305 |     await expect(checkbox).toBeChecked();
> 306 |     await expect(label).toHaveText('NEW');
      |                         ^ Error: expect(locator).toHaveText(expected) failed
  307 | 
  308 |     for (const mode of [
  309 |       { label: 'OLD', endpoint: oldLotsEndpoint, list: 'list_of_yard', checked: false },
  310 |       { label: 'NEW', endpoint: newLotsEndpoint, list: 'Result', checked: true },
  311 |     ]) {
  312 |       const priorRow = await page.locator(lotRows).first().elementHandle();
  313 |       try {
  314 |         const [response] = await Promise.all([apiResponse(page, 'GET', mode.endpoint), label.click()]);
  315 |         const data = await responseData(response, mode.label + ' lot listing');
  316 |         const entries = records(data, mode.list);
  317 |         test.skip(!entries.length, 'Blocked — populated fixture is required in both listing modes.');
  318 |         await expect(checkbox).toBeChecked({ checked: mode.checked });
  319 |         await expect(label).toHaveText(mode.label);
  320 |         // The list is rebuilt after each switch, even when both modes return the same count.
  321 |         await priorRow.waitForElementState('hidden');
  322 |         await expect(page.locator(lotRows)).toHaveCount(entries.length);
  323 |         await expect(page.locator(lotSubtotal)).toBeVisible();
  324 |         await expect(page.locator(yardRows)).toHaveCount(yards.length);
  325 |       } finally {
  326 |         await priorRow.dispose();
  327 |       }
  328 |     }
  329 |   });
  330 | 
  331 |   test('SCA-SELLER-09 account menu exposes its options and closes with the caret', async ({ page }) => {
  332 |     await reachSellerSelection(page, true);
  333 |     await selectSeller(page);
  334 |     const caret = page.locator('#User .ArrowSetting');
  335 |     const menu = page.locator('#Settings');
  336 |     await expect(menu).toBeHidden();
  337 |     await caret.click();
  338 |     await expect(menu).toBeVisible();
  339 |     await expect(menu.locator('> ul > li:visible')).toHaveText([
  340 |       'Account Selection', 'Account Settings', 'Change Username', 'Change Password', 'Sign out',
  341 |     ]);
  342 |     for (const [name, href] of [
  343 |       ['Account Selection', '/account_selection'], ['Change Username', '/change_username'],
  344 |       ['Change Password', '/change_password'],
  345 |     ]) {
  346 |       const link = menu.getByRole('link', { name, exact: true });
  347 |       await expect(link).toHaveAttribute('href', href);
  348 |       await link.click({ trial: true });
  349 |     }
  350 |     await menu.locator('.AccountSettings').click({ trial: true });
  351 |     await menu.locator('.SignOut_top').click({ trial: true });
  352 |     await caret.click();
  353 |     await expect(menu).toBeHidden();
  354 |   });
  355 | 
  356 |   test('SCA-SELLER-10 desktop dashboard fits the viewport', async ({ page }) => {
  357 |     await openLoadedDashboard(page);
  358 |     await expect(page.locator('#Sidebar')).toBeVisible();
  359 |     await assertHeaders(page, yardHeaders, lotHeaders);
  360 |     await assertRootFits(page);
  361 |     await expect.poll(() => page.locator('#DashboardFields li:visible, #DashboardFields_LFS li:visible')
  362 |       .evaluateAll(cells => cells.every(cell => {
  363 |         const bounds = cell.getBoundingClientRect();
  364 |         return bounds.left >= 0 && bounds.right <= window.innerWidth;
  365 |       })), { message: 'Desktop column boxes fit the viewport' }).toBe(true);
  366 |   });
  367 | 
  368 |   test('SCA-SELLER-11 tablet layout shows both full column sets', async ({ page }, info) => {
  369 |     await page.setViewportSize({ width: 768, height: 1024 });
  370 |     await openLoadedDashboard(page);
  371 |     await expect(page.locator('#Sidebar')).toBeVisible();
  372 |     await assertHeaders(page, yardHeaders, lotHeaders);
  373 |     await assertRootFits(page);
  374 | 
  375 |     const widths = await page.locator('#DashboardFields_LFS, #DashboardYardResults_LFS, #DashboardYardResultsTotal_LFS')
  376 |       .evaluateAll(regions => regions.map(region => {
  377 |         const bounds = region.getBoundingClientRect();
  378 |         return { region: region.id, left: bounds.left, right: bounds.right,
  379 |           clientWidth: region.clientWidth, scrollWidth: region.scrollWidth };
  380 |       }));
  381 |     await info.attach('Tablet lot header, row and subtotal measurements', {
  382 |       body: JSON.stringify(widths, null, 2), contentType: 'application/json',
  383 |     });
  384 |   });
  385 | });
  386 | 
  387 | test('SCA-SELLER-12 mobile dashboard shows the compact columns', { tag: '@mobile' }, async ({ page }) => {
  388 |   await page.setViewportSize({ width: 390, height: 844 });
  389 |   await openLoadedDashboard(page);
  390 |   await expect(page.locator('#Sidebar')).toBeHidden();
  391 |   await assertHeaders(page, ['Yard', '# of Units'], ['LOT', '# of Units', 'Status']);
  392 |   await expect(page.locator('#User .ArrowSetting')).toBeVisible();
  393 |   await expect(switchLabel(page)).toBeVisible();
  394 |   await assertRootFits(page);
  395 | });
  396 | 
```