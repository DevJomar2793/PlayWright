# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: inventory-help.spec.ts >> SCA-IH-11 form journey has no page errors or failed resources
- Location: tests/sca/inventory-help/inventory-help.spec.ts:245:1

# Error details

```
Error: uncaught page errors

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "Cannot read properties of undefined (reading 'noWeekends')",
+   "Cannot read properties of undefined (reading 'status')",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic: 
  - generic [ref=e4]:
    - list [ref=e6]:
      - listitem [ref=e7]:
        - link "ScrapCATapp FAQ" [ref=e8] [cursor=pointer]:
          - /url: /faq_sca
          - text: ScrapCATappFAQ
      - listitem [ref=e9]:
        - link "View the ScrapCATapp Mailbox Archive" [ref=e10] [cursor=pointer]:
          - /url: /sca_mailbox_archive
          - text: View the ScrapCATappMailbox Archive
      - listitem [ref=e11]: Contact UsWorker
      - listitem [ref=e12]:
        - link "ScrapCATapp - Video Inventory Process" [ref=e13] [cursor=pointer]:
          - /url: /sca_inventory_process
          - text: ScrapCATapp - VideoInventory Process
      - listitem [ref=e14]:
        - link "ScrapCATapp Worker Resources" [ref=e15] [cursor=pointer]:
          - /url: /worker-resource
          - text: ScrapCATappWorker Resources
    - text: 
  - generic [ref=e16]:
    - generic [ref=e17]:
      - generic [ref=e18]:
        - link [ref=e20] [cursor=pointer]:
          - /url: /
        - generic [ref=e21]:
          - heading "Inventory Help" [level=1] [ref=e22]
          - heading [level=6] [ref=e23]:
            - link "(If you do not see your issue below, please click here to leave a general message)" [ref=e24] [cursor=pointer]:
              - /url: /contact-us
          - generic [ref=e25]:
            - generic [ref=e26]:
              - list [ref=e28]:
                - listitem [ref=e29]:
                  - generic [ref=e30]:
                    - generic [ref=e31]: "*"
                    - text: "Issue:"
                  - generic [ref=e32]:
                    - generic [ref=e33]: Required
                    - combobox [ref=e34]:
                      - option "Select Issue" [disabled]
                      - option "Delete a Single Unit" [selected]
                      - option "Delete Multiple Units"
                      - option "Missing Units in Box (Sync Error)"
                      - option "Delete a Box"
                      - option "Change Fullness to Empty"
                      - option "Change Fullness to 1/2"
                      - option "Change Box Status to Active (Open Box)"
                      - option "Adjust CGS# to match SIC#"
                      - option "Change Fullness to Full"
                      - option "Change Fullness to 3/4"
                      - option "Change Fullness to 1/4"
                      - option "Box Weight"
                      - option "Other"
                - listitem [ref=e35]:
                  - generic [ref=e36]:
                    - generic [ref=e37]: "*"
                    - text: "5 Digit Box #:"
                  - generic [ref=e38]:
                    - generic [ref=e39]: Required
                    - textbox [ref=e40]: asdas
                - listitem [ref=e41]:
                  - generic [ref=e42]: "Unit SIC #:"
                  - generic [ref=e43]:
                    - generic [ref=e44]: "(The # written on Unit)"
                    - textbox [ref=e45]: "111"
              - list [ref=e47]:
                - listitem [ref=e48]:
                  - generic [ref=e49]: "Company:"
                  - generic [ref=e50]:
                    - generic [ref=e51]: (If needed)
                    - textbox [ref=e52]: Test Company
                - listitem [ref=e53]:
                  - generic [ref=e54]: "Name:"
                  - generic [ref=e55]:
                    - generic [ref=e56]: (If you would like email confirmation when task is done)
                    - textbox [ref=e57]: Test Name
                - listitem [ref=e58]:
                  - generic [ref=e59]:
                    - generic [ref=e60]: "*"
                    - text: "Email Address:"
                  - generic [ref=e61]:
                    - generic [ref=e62]: Required
                    - textbox [ref=e63]: Test@email.com
                - listitem [ref=e64]:
                  - generic [ref=e65]:
                    - generic [ref=e66]: "*"
                    - text: "Contact Number:"
                  - generic [ref=e67]:
                    - generic [ref=e68]: Required
                    - textbox [ref=e69]: (532) 423-4234
            - generic [ref=e71]:
              - heading "Notes:" [level=5] [ref=e72]
              - textbox [ref=e73]: Test Text
          - button "Submit Message" [active] [ref=e74] [cursor=pointer]
        - generic [ref=e75]:
          - list [ref=e77]:
            - listitem [ref=e78]:
              - generic [ref=e82]: Scott Vollero
            - listitem [ref=e83]:
              - generic [ref=e87]: Scott@ScrapCATapp.com
            - listitem [ref=e88]:
              - generic [ref=e92]: 714 920 7937
          - list [ref=e94]:
            - listitem [ref=e95]:
              - generic [ref=e99]: Christopher Gaines
            - listitem [ref=e100]:
              - generic [ref=e104]: CRG@ScrapCATapp.com
            - listitem [ref=e105]:
              - generic [ref=e109]: 909 489 8454
          - list [ref=e111]:
            - listitem [ref=e112]:
              - generic [ref=e116]: ScrapCATapp Admin
            - listitem [ref=e117]:
              - generic [ref=e121]: Help@ScrapCATapp.com
      - generic [ref=e122]:
        - generic [ref=e125]:
          - heading "We Do NOT Buy. We Do NOT Sell." [level=6] [ref=e126]
          - heading "The Premier Online Auction/Marketplace" [level=6] [ref=e127]:
            - text: The
            - generic [ref=e128]: Premier Online Auction/Marketplace
          - heading "for Scrap Catalytic Converter Sales" [level=6] [ref=e129]
        - link [ref=e131] [cursor=pointer]:
          - /url: /instructions/inventory-help-instructions
          - button "Inventory Help Instruction" [ref=e132]
    - generic [ref=e133]: A 170 ©2026 ScrapCATapp.com
```

# Test source

```ts
  158 |   { label: 'recorded overflow', sic: recorded.sic, phone: recorded.phone },
  159 |   { label: 'apparent mask length', sic: '111', phone: '(532) 423-4234' },
  160 | ]) {
  161 |   test(`SCA-IH-07 SIC and phone masks are stable after blur: ${sample.label}`, async ({ page }) => {
  162 |     await openForm(page);
  163 |     await page.locator('#sic').fill(sample.sic);
  164 |     await page.locator('#masknumber').fill(sample.phone);
  165 |     const sic = await page.locator('#sic').inputValue();
  166 |     const phone = await page.locator('#masknumber').inputValue();
  167 |     await page.locator('#notes').click();
  168 |     await expect(page.locator('#sic')).toHaveValue(sic);
  169 |     await expect(page.locator('#masknumber')).toHaveValue(phone);
  170 |     test.info().annotations.push({ type: 'mask observation',
  171 |       description: `${sample.label}: SIC=${sic}; phone=${phone}` });
  172 |   });
  173 | }
  174 | 
  175 | test('SCA-IH-08 optional fields can be empty at confirmation', async ({ page }) => {
  176 |   await openForm(page);
  177 |   await page.locator('#issue').selectOption(issue);
  178 |   await page.locator('#box-number').fill('12345');
  179 |   await page.locator('#email').fill('qa@example.invalid');
  180 |   await page.locator('#masknumber').fill('(532) 423-4234');
  181 |   const posts = observeFormPosts(page);
  182 |   await page.getByRole('button', { name: 'Submit Message' }).click();
  183 |   await expect(dialogFor(page)).toBeVisible();
  184 |   await dialogFor(page).getByRole('button', { name: 'Cancel' }).click();
  185 |   for (const id of ['company', 'name', 'notes']) await expect(page.locator(`#${id}`)).toBeEmpty();
  186 |   await page.locator('#notes').click({ modifiers: ['Shift'] });
  187 |   await page.locator('#notes').fill(recorded.notes);
  188 |   await page.getByRole('button', { name: 'Submit Message' }).click();
  189 |   await expect(dialogFor(page)).toBeVisible();
  190 |   await dialogFor(page).getByRole('button', { name: 'Cancel' }).click();
  191 |   await expect(page.locator('#notes')).toHaveValue(recorded.notes);
  192 |   expect(posts).toEqual([]);
  193 | });
  194 | 
  195 | test('SCA-IH-09 form fields and logo have accessible names', async ({ page }) => {
  196 |   await openForm(page);
  197 |   for (const [id, name] of [
  198 |     ['issue', 'Issue'], ['box-number', '5 Digit Box #'], ['sic', 'Unit SIC #'],
  199 |     ['company', 'Company'], ['name', 'Name'], ['email', 'Email Address'],
  200 |     ['masknumber', 'Contact Number'], ['notes', 'Notes'],
  201 |   ]) {
  202 |     const snapshot = await page.locator(`#${id}`).ariaSnapshot();
  203 |     expect.soft(snapshot, `${id} accessible name`).toContain(`"${name}"`);
  204 |   }
  205 |   const logoSnapshot = await page.locator('a[href="/"]').first().ariaSnapshot();
  206 |   expect.soft(logoSnapshot, 'logo link accessible name').toContain('ScrapCATapp');
  207 |   await page.locator('#name').click();
  208 |   await page.keyboard.press('Tab');
  209 |   await expect(page.locator('#email')).toBeFocused();
  210 |   await page.keyboard.press('Tab');
  211 |   await expect(page.locator('#masknumber')).toBeFocused();
  212 | });
  213 | 
  214 | test('SCA-IH-10 mobile form and images fit the viewport @mobile', async ({ page }) => {
  215 |   await openForm(page);
  216 |   await page.locator('#issue').selectOption(issue);
  217 |   const layout = await page.evaluate(() => ({
  218 |     viewport: innerWidth, document: document.documentElement.scrollWidth,
  219 |     images: [...document.images].filter(image => image.getClientRects().length).map(image => ({
  220 |       loaded: image.complete && image.naturalWidth > 0,
  221 |       naturalRatio: image.naturalWidth / image.naturalHeight,
  222 |       boxRatio: image.getBoundingClientRect().width / image.getBoundingClientRect().height,
  223 |     })),
  224 |   }));
  225 |   expect(layout.document).toBeLessThanOrEqual(layout.viewport);
  226 |   expect(layout.images.length).toBeGreaterThan(0);
  227 |   for (const image of layout.images) {
  228 |     expect(image.loaded).toBe(true);
  229 |     expect(Math.abs(image.naturalRatio - image.boxRatio) / image.naturalRatio).toBeLessThan(0.05);
  230 |   }
  231 |   for (const id of fields) {
  232 |     const control = page.locator(`#${id}`);
  233 |     await expect(control).toBeVisible();
  234 |     const box = await control.boundingBox();
  235 |     expect(box).not.toBeNull();
  236 |     expect(box!.x).toBeGreaterThanOrEqual(0);
  237 |     expect(box!.x + box!.width).toBeLessThanOrEqual(layout.viewport + 1);
  238 |   }
  239 |   await expect(page.locator('#issue')).toHaveValue(issue);
  240 |   await expect(page.getByRole('button', { name: 'Submit Message' })).toBeVisible();
  241 |   await expect(page.getByRole('button', { name: 'Inventory Help Instruction' })).toBeVisible();
  242 |   await expect(page.getByText('ScrapCATapp Admin')).toBeVisible();
  243 | });
  244 | 
  245 | test('SCA-IH-11 form journey has no page errors or failed resources', async ({ page }) => {
  246 |   const errors: string[] = [];
  247 |   const failed: string[] = [];
  248 |   const warnings: string[] = [];
  249 |   page.on('pageerror', error => errors.push(error.message));
  250 |   page.on('requestfailed', request => failed.push(new URL(request.url()).pathname));
  251 |   page.on('console', message => { if (message.type() === 'warning') warnings.push(message.text()); });
  252 |   await openForm(page);
  253 |   await fillRecordedFlow(page);
  254 |   await page.getByRole('button', { name: 'Submit Message' }).click();
  255 |   await expect(dialogFor(page)).toBeVisible();
  256 |   await dialogFor(page).getByRole('button', { name: 'Cancel' }).click();
  257 |   await expect(dialogFor(page)).toBeHidden();
> 258 |   expect(errors, 'uncaught page errors').toEqual([]);
      |                                          ^ Error: uncaught page errors
  259 |   expect(failed, 'failed resource requests').toEqual([]);
  260 |   expect(warnings, 'browser console warnings').toEqual([]);
  261 | });
  262 | 
```