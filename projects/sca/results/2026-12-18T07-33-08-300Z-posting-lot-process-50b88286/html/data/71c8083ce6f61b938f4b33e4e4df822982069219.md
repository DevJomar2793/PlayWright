# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: posting-lot.spec.ts >> SCA-LOT-12 Cancel LOT dialog can be dismissed safely
- Location: tests/sca/seller/posting-lot-process/posting-lot.spec.ts:233:1

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator: getByRole('dialog', { name: 'Cancel LOT' }).getByRole('textbox')
Expected: "QA automation cancellation 28e412e981af"
Error: Not an input element

Call log:
  - Expect "toHaveValue" getByRole('dialog', { name: 'Cancel LOT' }).getByRole('textbox') with timeout 60000ms
  - waiting for getByRole('dialog', { name: 'Cancel LOT' }).getByRole('textbox')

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
          - generic [ref=f4e16]: "Platinum: $1,326 ( +55 ) | Palladium: $909 ( +56 ) | Rhodium: $7,950 ( +0 )"
          - generic [ref=f4e17]: Click Here for Previous Prices
        - list [ref=f4e19]:
          - listitem [ref=f4e20]:
            - link [ref=f4e21] [cursor=pointer]:
              - /url: /dashboard
          - listitem [ref=f4e23]: QA-Jomar
          - listitem [ref=f4e24]:
            - generic [ref=f4e25]: 
    - generic [ref=f4e27]:
      - list [ref=f4e29]:
        - listitem [ref=f4e30] [cursor=pointer]:
          - link "Dashboard" [ref=f4e31]:
            - /url: /dashboard
        - listitem [ref=f4e36] [cursor=pointer]:
          - link "Marketplace" [ref=f4e37]:
            - /url: /mp/marketplace
        - listitem [ref=f4e42] [cursor=pointer]:
          - link "Create a LOT" [ref=f4e43]:
            - /url: /create_lot
        - listitem [ref=f4e48] [cursor=pointer]:
          - link "View My LOTS" [ref=f4e49]:
            - /url: /edit_lot
        - listitem [ref=f4e54] [cursor=pointer]:
          - generic [ref=f4e55]: LOT Documents
        - listitem [ref=f4e60] [cursor=pointer]:
          - link "View Buyer Bids" [ref=f4e61]:
            - /url: /bids
        - listitem [ref=f4e66] [cursor=pointer]:
          - generic [ref=f4e67]: View Specific Box#
        - listitem [ref=f4e72] [cursor=pointer]:
          - generic [ref=f4e73]: View Boxes
        - listitem
        - listitem [ref=f4e81] [cursor=pointer]:
          - generic [ref=f4e82]: Box Audit
        - listitem [ref=f4e87] [cursor=pointer]:
          - generic [ref=f4e88]: Create a Box
        - listitem [ref=f4e93] [cursor=pointer]:
          - generic [ref=f4e94]: Delete a Unit/Box
        - listitem [ref=f4e99] [cursor=pointer]:
          - generic [ref=f4e100]: Seller Reports
        - listitem
        - listitem [ref=f4e108] [cursor=pointer]:
          - generic [ref=f4e109]: Recent Comments
        - listitem [ref=f4e114] [cursor=pointer]:
          - link "Add/Edit Yard Info" [ref=f4e115]:
            - /url: /edit_yard
        - listitem [ref=f4e120] [cursor=pointer]:
          - link "Edit Workers" [ref=f4e121]:
            - /url: /edit_worker
        - listitem [ref=f4e126] [cursor=pointer]:
          - generic [ref=f4e127]: Sign Out
      - generic [ref=f4e132]:
        - generic [ref=f4e133]:
          - list [ref=f4e135]:
            - listitem [ref=f4e136] [cursor=pointer]: Add/Delete Box
            - listitem [ref=f4e137] [cursor=pointer]: Cancel LOT
            - listitem [ref=f4e138] [cursor=pointer]: Clear / Reset Form
            - listitem [ref=f4e139] [cursor=pointer]: LOT Count
            - listitem [ref=f4e140] [cursor=pointer]:
              - link "View My LOTs" [ref=f4e141]:
                - /url: /edit_lot
            - listitem [ref=f4e142] [cursor=pointer]:
              - link "Back to Dashboard" [ref=f4e143]:
                - /url: /dashboard
          - generic [ref=f4e144]:
            - generic [ref=f4e145]:
              - text: "Seller Terms for LOT: 7TM3"
              - generic [ref=f4e146]: (PENDING)
            - generic [ref=f4e147]:
              - button "Offer This LOT For Sale" [ref=f4e148] [cursor=pointer]
              - button "( Click Here for More Options )" [ref=f4e150] [cursor=pointer]:
                - text: (
                - generic [ref=f4e154]:
                  - generic [ref=f4e155]: Click Here for
                  - generic [ref=f4e156]: More Options
                - text: )
          - generic [ref=f4e157]:
            - generic [ref=f4e158]:
              - generic [ref=f4e159]: To Complete This Form, Please Select the Bid Start Date and the other Desired Seller Terms Below, Then Press the Green "Offer This LOT For Sale" Button.
              - generic [ref=f4e160]:
                - text: All sections must be filled out or have at least one option selected.
                - generic [ref=f4e161]:
                  - text: Hover over the
                  - generic [ref=f4e162]: 
                  - text: for instructions/explanations
            - generic [ref=f4e163]:
              - generic [ref=f4e164]: (START HERE)
              - list [ref=f4e166]:
                - listitem [ref=f4e167]:
                  - generic [ref=f4e168]:
                    - text: LOT Bid Starts on
                    - generic [ref=f4e169]: 
                  - textbox "mm/dd/yyyy" [ref=f4e170]
                - listitem [ref=f4e171]:
                  - generic [ref=f4e172]:
                    - text: LOT Bid Ends on
                    - generic [ref=f4e173]: 
                  - textbox "mm/dd/yyyy" [ref=f4e174]
                - listitem [ref=f4e175]:
                  - generic [ref=f4e176]:
                    - text: Seller will award LOT Bid on
                    - generic [ref=f4e177]: 
                  - textbox "mm/dd/yyyy" [ref=f4e178]
                - listitem [ref=f4e179]:
                  - generic [ref=f4e180]:
                    - text: LOT Location Address / Shipping Contact Information
                    - generic [ref=f4e181]: 
                  - generic [ref=f4e182]:
                    - generic [ref=f4e183]: Yard
                    - generic [ref=f4e184]:
                      - generic [ref=f4e185]: Jomar Cerrado231 231 2312
                      - generic [ref=f4e186]: Jomarcerrado2793@gmail.comOtaro St., 144, Edmonton, BC, T5J 0N4, Canada
                    - generic [ref=f4e187]: Edit
                - listitem [ref=f4e188]:
                  - generic [ref=f4e189]:
                    - text: Bid Reserve Amount
                    - generic [ref=f4e190]: 
                  - textbox [ref=f4e191]
            - generic [ref=f4e192]:
              - generic [ref=f4e193]:
                - list [ref=f4e195]:
                  - listitem [ref=f4e196]:
                    - generic [ref=f4e197]:
                      - text: Bid Type Requested
                      - generic [ref=f4e198]: 
                      - generic [ref=f4e199]: Sellect All that are requested
                      - list [ref=f4e200]:
                        - listitem [ref=f4e201]:
                          - generic [ref=f4e202]:
                            - checkbox "Unit Bid" [ref=f4e203]
                            - text: Unit Bid
                        - listitem [ref=f4e204]:
                          - generic [ref=f4e205]:
                            - checkbox "Assay Bid" [ref=f4e206]
                            - text: Assay Bid
                  - listitem [ref=f4e207]:
                    - generic [ref=f4e208]:
                      - text: Transaction Assistance
                      - generic [ref=f4e209]: 
                      - generic [ref=f4e210]: Sellect One or Both
                      - list [ref=f4e211]:
                        - listitem [ref=f4e212]:
                          - generic [ref=f4e213]:
                            - checkbox "Seller Requires use of ScrapCATapp Transaction Assistance" [ref=f4e214]
                            - text: Seller Requires use of ScrapCATapp Transaction Assistance
                - list [ref=f4e216]:
                  - listitem [ref=f4e217]:
                    - generic [ref=f4e218]:
                      - text: Seller Payment Terms
                      - generic [ref=f4e219]: 
                      - generic [ref=f4e220]: Select all that are acceptable
                      - list [ref=f4e221]:
                        - listitem [ref=f4e222]:
                          - generic [ref=f4e223]:
                            - checkbox "100% Payment w/ Executed BL" [ref=f4e224]
                            - text: 100% Payment w/ Executed BL
                        - listitem [ref=f4e225]:
                          - generic [ref=f4e226]:
                            - checkbox "80% Payment w/ EBL - 20% after Audit/Inspection" [ref=f4e227]
                            - text: 80% Payment w/ EBL - 20% after Audit/Inspection
                        - listitem [ref=f4e228]:
                          - generic [ref=f4e229]:
                            - checkbox "Buyer Prepays before Units are shipped" [ref=f4e230]
                            - text: Buyer Prepays before Units are shipped
                        - listitem [ref=f4e231]:
                          - generic [ref=f4e232]:
                            - checkbox "Buyer Pays after Inspection" [ref=f4e233]
                            - text: Buyer Pays after Inspection
                        - listitem [ref=f4e234]:
                          - generic [ref=f4e235]:
                            - checkbox "Other (Specify in \"Notes\" Below\")" [ref=f4e236]
                            - text: Other (Specify in "Notes" Below")
                  - listitem [ref=f4e237]:
                    - generic [ref=f4e238]:
                      - text: Seller Inspection Terms
                      - generic [ref=f4e239]: 
                      - generic [ref=f4e240]: Select all that are acceptable
                      - list [ref=f4e241]:
                        - listitem [ref=f4e242]:
                          - generic [ref=f4e243]:
                            - checkbox "Buyer Inspects at Seller's Location" [ref=f4e244]
                            - text: Buyer Inspects at Seller's Location
                        - listitem [ref=f4e245]:
                          - generic [ref=f4e246]:
                            - checkbox "Buyer Inspects at Buyer's Location" [ref=f4e247]
                            - text: Buyer Inspects at Buyer's Location
                        - listitem [ref=f4e248]:
                          - generic [ref=f4e249]:
                            - checkbox "ScrapCAT Depot 3rd Party Audit" [ref=f4e250]
                            - text: ScrapCAT Depot 3rd Party Audit
                        - listitem [ref=f4e251]:
                          - generic [ref=f4e252]:
                            - checkbox "Other (Specify in \"Notes\" Below)" [ref=f4e253]
                            - text: Other (Specify in "Notes" Below)
              - generic [ref=f4e254]:
                - list [ref=f4e256]:
                  - listitem [ref=f4e257]:
                    - generic [ref=f4e258]:
                      - generic [ref=f4e259]:
                        - text: Seller Shipping Expense Terms
                        - generic [ref=f4e260]: 
                      - generic [ref=f4e261]: Select one
                      - list [ref=f4e262]:
                        - listitem [ref=f4e263]:
                          - generic [ref=f4e264] [cursor=pointer]:
                            - radio "Paid by Seller" [ref=f4e265]
                            - text: Paid by Seller
                        - listitem [ref=f4e267]:
                          - generic [ref=f4e268] [cursor=pointer]:
                            - radio "Paid by Buyer" [ref=f4e269]
                            - text: Paid by Buyer
                        - listitem [ref=f4e271]:
                          - generic [ref=f4e272] [cursor=pointer]:
                            - radio "Others (Specify in \"Notes\" Below)" [ref=f4e273]
                            - text: Others (Specify in "Notes" Below)
                  - listitem [ref=f4e275]:
                    - generic [ref=f4e276]:
                      - generic [ref=f4e277]:
                        - text: Seller Pick-up Terms
                        - generic [ref=f4e278]: 
                      - generic [ref=f4e279]: Select one
                      - list [ref=f4e280]:
                        - listitem [ref=f4e281]:
                          - generic [ref=f4e282] [cursor=pointer]:
                            - radio "Normal Business Hours" [ref=f4e283]
                            - text: Normal Business Hours
                        - listitem [ref=f4e285]:
                          - generic [ref=f4e286] [cursor=pointer]:
                            - radio "Before Noon" [ref=f4e287]
                            - text: Before Noon
                        - listitem [ref=f4e289]:
                          - generic [ref=f4e290] [cursor=pointer]:
                            - radio "After Noon" [ref=f4e291]
                            - text: After Noon
                        - listitem [ref=f4e293]:
                          - generic [ref=f4e294] [cursor=pointer]:
                            - radio "Others (Specify in \"Notes\" Below)" [ref=f4e295]
                            - text: Others (Specify in "Notes" Below)
                  - listitem [ref=f4e297]:
                    - generic [ref=f4e298]:
                      - generic [ref=f4e299]:
                        - text: Seller Loading Terms
                        - generic [ref=f4e300]: 
                      - generic [ref=f4e301]: Select one
                      - list [ref=f4e302]:
                        - listitem [ref=f4e303]:
                          - generic [ref=f4e304] [cursor=pointer]:
                            - radio "Seller will assist" [ref=f4e305]
                            - text: Seller will assist
                        - listitem [ref=f4e307]:
                          - generic [ref=f4e308] [cursor=pointer]:
                            - radio "Seller will NOT assist" [ref=f4e309]
                            - text: Seller will NOT assist
                        - listitem [ref=f4e311]:
                          - generic [ref=f4e312] [cursor=pointer]:
                            - radio "Others (Specify in \"Notes\" Below)" [ref=f4e313]
                            - text: Others (Specify in "Notes" Below)
                - generic [ref=f4e315]:
                  - generic [ref=f4e316]:
                    - toolbar [ref=f4e317]:
                      - generic [ref=f4e318]:
                        - button "Bold (⌘+B)" [ref=f4e319] [cursor=pointer]:
                          - generic [ref=f4e320]: 
                        - button "Underline (⌘+U)" [ref=f4e321] [cursor=pointer]:
                          - generic [ref=f4e322]: 
                        - button "Remove Font Style (⌘+\\)" [ref=f4e323] [cursor=pointer]:
                          - generic [ref=f4e324]: 
                      - generic [ref=f4e326]:
                        - button "Recent Color" [ref=f4e327] [cursor=pointer]:
                          - generic [ref=f4e328]: 
                        - button "More Color" [ref=f4e329] [cursor=pointer]:
                          - generic [ref=f4e330]: 
                      - generic [ref=f4e331]:
                        - button "Unordered list (⌘+⇧+NUM7)" [ref=f4e332] [cursor=pointer]:
                          - generic [ref=f4e333]: 
                        - button "Ordered list (⌘+⇧+NUM8)" [ref=f4e334] [cursor=pointer]:
                          - generic [ref=f4e335]: 
                        - generic [ref=f4e336]:
                          - button "Paragraph" [ref=f4e337] [cursor=pointer]:
                            - generic [ref=f4e338]:
                              - text: 
                              - generic [ref=f4e339]: 
                          - text:      
                      - button "Link (⌘+K)" [ref=f4e341] [cursor=pointer]:
                        - generic [ref=f4e342]: 
                      - button "Full Screen" [ref=f4e344] [cursor=pointer]:
                        - generic [ref=f4e345]: 
                      - button "Line Height" [ref=f4e348] [cursor=pointer]:
                        - generic [ref=f4e349]:
                          - text: 
                          - generic [ref=f4e350]: 
                    - textbox [ref=f4e352]
                    - status
                    - status [ref=f4e353]:
                      - generic "resize" [ref=f4e354]
                    - text:                  
                  - generic [ref=f4e359]:
                    - checkbox "Please Click Here if you have included a Specific Term or Condition in the Notes Section above that needs to be agreed to by the Buyer." [ref=f4e360]
                    - text: Please Click Here if you have included a Specific Term or Condition in the Notes Section above that needs to be agreed to by the Buyer.
          - generic [ref=f4e361]: Boxes in this LOT
          - generic [ref=f4e362]:
            - list [ref=f4e364]:
              - listitem [ref=f4e365]: "#"
              - listitem [ref=f4e366]: Box
              - listitem [ref=f4e367]: Yard
              - listitem [ref=f4e368]: "# of Units"
              - listitem [ref=f4e369]: "# of Full Equivalent Units"
              - listitem [ref=f4e370]: Appraisal Value
              - listitem [ref=f4e371]: Avg per FEU
              - listitem [ref=f4e372]: Seal Number
              - listitem [ref=f4e373]:
                - text: Gross Box Weight (lbs)
                - generic [ref=f4e374]: 
              - listitem [ref=f4e375]: Tare Box Weight (lbs)
              - listitem [ref=f4e376]: Net Box Weight (lbs)
              - listitem [ref=f4e377]: Comments
              - listitem [ref=f4e378]: Action
            - list [ref=f4e381]:
              - listitem [ref=f4e382]: "1"
              - listitem [ref=f4e383]:
                - link "RUVWM" [ref=f4e384] [cursor=pointer]:
                  - /url: /lot/9307/yard/42543/box/RUVWM
              - listitem "JomarTestYard" [ref=f4e385]: JomarTestY
              - listitem [ref=f4e386]: "36"
              - listitem [ref=f4e387]: "36.00"
              - listitem [ref=f4e388]: $0.00
              - listitem [ref=f4e389]: "0.00"
              - listitem [ref=f4e390]:
                - textbox [ref=f4e391]: "0"
              - listitem [ref=f4e392]:
                - textbox [ref=f4e393]: N/A
              - listitem [ref=f4e394]:
                - textbox [ref=f4e395]: N/A
              - listitem [ref=f4e396]:
                - textbox [ref=f4e397]: N/A
              - listitem [ref=f4e398]: "NO"
              - listitem [ref=f4e399]:
                - combobox [ref=f4e400]:
                  - option "Choose Action" [selected]
                  - option "View Units"
                  - option "Print Box Label"
                  - option "View Box Comments"
                  - option "View Box Info"
                  - option "Box Counts"
            - list [ref=f4e404]:
              - listitem [ref=f4e405]: Grand Total
              - listitem [ref=f4e406]: "1"
              - listitem
              - listitem [ref=f4e407]: "36"
              - listitem [ref=f4e408]: "36.00"
              - listitem [ref=f4e409]: $0.00
              - listitem [ref=f4e410]: "0.00"
              - listitem
              - listitem [ref=f4e411]: "0"
              - listitem [ref=f4e412]: "0"
              - listitem [ref=f4e413]: "0"
              - listitem
              - listitem
        - generic [ref=f4e414]:
          - list:
            - listitem [ref=f4e415]: S 22 © 2026 ScrapCATapp
  - text:      
  - dialog "Cancel LOT" [ref=f4e417]:
    - generic [ref=f4e418]:
      - generic [ref=f4e419]: "!"
      - heading "Cancel LOT" [level=2] [ref=f4e421]
    - generic [ref=f4e422]:
      - generic [ref=f4e423]:
        - generic [ref=f4e424]: You are about to cancel this LOT on the Marketplace
        - generic [ref=f4e427]:
          - toolbar [ref=f4e428]:
            - generic [ref=f4e429]:
              - button "Bold (⌘+B)" [ref=f4e430] [cursor=pointer]:
                - generic [ref=f4e431]: 
              - button "Underline (⌘+U)" [ref=f4e432] [cursor=pointer]:
                - generic [ref=f4e433]: 
              - button "Remove Font Style (⌘+\\)" [ref=f4e434] [cursor=pointer]:
                - generic [ref=f4e435]: 
            - generic [ref=f4e437]:
              - button "Recent Color" [ref=f4e438] [cursor=pointer]:
                - generic [ref=f4e439]: 
              - button "More Color" [ref=f4e440] [cursor=pointer]:
                - generic [ref=f4e441]: 
            - generic [ref=f4e442]:
              - button "Unordered list (⌘+⇧+NUM7)" [ref=f4e443] [cursor=pointer]:
                - generic [ref=f4e444]: 
              - button "Ordered list (⌘+⇧+NUM8)" [ref=f4e445] [cursor=pointer]:
                - generic [ref=f4e446]: 
              - generic [ref=f4e447]:
                - button "Paragraph" [ref=f4e448] [cursor=pointer]:
                  - generic [ref=f4e449]:
                    - text: 
                    - generic [ref=f4e450]: 
                - text:      
            - button "Link (⌘+K)" [ref=f4e452] [cursor=pointer]:
              - generic [ref=f4e453]: 
            - button "Full Screen" [ref=f4e455] [cursor=pointer]:
              - generic [ref=f4e456]: 
            - button "Line Height" [ref=f4e459] [cursor=pointer]:
              - generic [ref=f4e460]:
                - text: 
                - generic [ref=f4e461]: 
          - textbox [active] [ref=f4e463]
          - status
          - status [ref=f4e464]:
            - generic "resize" [ref=f4e465]
          - text:                  
      - text: "!"
    - generic [ref=f4e469]:
      - button "Cancel" [ref=f4e470] [cursor=pointer]
      - button "Cancel LOT" [ref=f4e471] [cursor=pointer]
    - generic [ref=f4e472]: S 18 © 2026 ScrapCATapp
```

# Test source

```ts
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
  242 |   const marker = 'QA automation cancellation ' + generatedToken(info, 'cancel-reason');
  243 |   await reason.fill(marker);
> 244 |   await expect(reason).toHaveValue(marker);
      |                        ^ Error: expect(locator).toHaveValue(expected) failed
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
  301 |   expect(errors, 'No uncaught page errors').toEqual([]);
  302 |   expect(failed, 'Ready-box request did not fail').toEqual([]);
  303 | });
  304 | 
```