# SCA Posting LOT Codegen Exploration

Explored the SCA staging site in Playwright MCP Chromium on December 18, 2026. The reference was `tests/sca/seller/posting-lot-process/posting-lot.spec.ts`; it was read but not changed. This report covers its **Posting LOT Process** and **Cancel LOT** recordings. The browser session used the repository's configured SCA credentials without copying them into evidence. No lot was created, offered, or cancelled.

## Process overview and observed sequence

The recorded workflow signs into a seller account, selects a closed box, creates a lot, enters seller terms, offers the lot for sale, then opens the resulting sale. Its second recording creates another lot and cancels it. Saving, offering, and cancelling change staging data, so exploration stopped at the corresponding confirmation controls. An existing **PENDING** lot was opened read-only to inspect the term sheet and cancellation dialog. That existing lot is a substitute for UI inspection, not evidence that the recorded creation succeeded.

| Recorded order | Action and purpose | Live observation |
| --- | --- | --- |
| 1–8 | Open `/`; check the introductory link; focus and fill Username and Password; sign in. | Landing page rendered. The fields were accessible as `Username` and `UserPasswordname`. Sign-in reached `/account_selection`. The two Username clicks and Tab in Codegen are focus actions; the second click is redundant for filling. |
| 9–12 | Select Seller Account, verify Dashboard, open **Create a LOT**, verify Dashboard link. | Reached `/dashboard`, then `/create_lot`. The dashboard link was visible on both pages. |
| 13 | Check the recorded box ID, then click **Specify LOT Terms and Post on…**. | The recorded box ID was absent. Four different closed boxes loaded. Selecting one current box changed its checkbox state and added one row to **Selected Boxes for LOT**, with totals of 1 box, 5 units, and 5.00 FEU in this session. |
| 14–15 | Confirm **Create a LOT** with **Save and Go to Term Sheet**. | The dialog opened and explained that the selected boxes would form a lot. **Cancel** dismissed it. **Save and Go to Term Sheet** was not clicked; the new lot and its navigation were not verified. |
| 16–43 | Choose start/end dates, bid types, payment, shipping, pickup, loading, inspection, special-term checkbox, notes, seal, weights, and reserve amount. | The same controls were inspected on an existing pending lot at `/lot/<id>`. They were not filled because the new lot was not created. The recorded start date **17** was disabled in the December 18 date picker; **18** was available. The code-generated end-date input ID had changed. |
| 44–49 | Click **Offer This LOT For Sale**, confirm terms, click **Proceed**, then **Offer for Sale**. | The offer button was present on the existing pending lot. The confirmation checkbox, **Proceed** dialog, offer API, and resulting **FOR SALE** state were not exercised. |
| Cancel flow 1–15 | Sign in, create a second lot from the recorded second box ID, then open **More Options → Cancel LOT**. | The second recorded box ID was also absent. Creation was not repeated. On an existing pending lot, **More Options** exposed **Cancel LOT**, which opened a dialog with a reason editor, **Cancel**, and **Cancel LOT**. |
| Cancel flow 16–20 | Fill a cancellation reason, click **Cancel LOT**, acknowledge **OK**. | The reason and final cancellation controls were not exercised. **Cancel** dismissed the dialog. No success message, backend cancellation, or final state was verified. |

## UI elements and locator findings

| Element | Observed locator or structure | Notes |
| --- | --- | --- |
| Seller entry | `getByText('Seller Account', { exact: true })` | Account-selection item. |
| Create a LOT | `getByRole('link', { name: 'Create a LOT' })` | Navigates to `/create_lot`. |
| Ready box | `input[name="BRFS_check"]` scoped to the row containing the desired box code | Codegen's numeric checkbox IDs were not stable; both recorded IDs were absent. The checkboxes had no accessible names in the snapshot. |
| Terms action | `getByRole('button', { name: /Specify LOT Terms and Post on/ })` | Opens the **Create a LOT** dialog after a selection. |
| Creation confirmation | `getByRole('dialog', { name: 'Create a LOT' })` | Contains **Cancel** and **Save and Go to Term Sheet**. |
| Bid dates | `#bidstarts`, `input[name="bidends"]`, `input[name="bidac"]` | The latter two generated `dp…` IDs change across sessions. Calendar dates depend on the current date. |
| Bid reserve | `input[name="bresam"]` | Plain text input in the inspected pending lot. |
| Bid and payment options | `getByRole('checkbox', { name: 'Unit Bid' })`, `getByRole('checkbox', { name: 'Assay Bid' })`, and the option's accessible text | The recorded **% Payment w/ Executed BL** maps to the live **100% Payment w/ Executed BL** option. |
| Shipping, pickup, loading | `getByRole('radio', { name: 'Paid by Seller' })`, `getByRole('radio', { name: 'Normal Business Hours' })`, `getByRole('radio', { name: 'Seller will assist' })` | Three separate radio groups. |
| Inspection and assistance | Named checkboxes for **Buyer Inspects at Seller's Location** and **Seller Requires use of ScrapCATapp Transaction Assistance** | Labels were accessible in the pending term sheet. |
| Notes and special terms | Rich text editor with `role="textbox"`, and named special-term checkbox | Codegen's `getByRole('textbox').nth(4)` depends on field order. Scope to the notes section/editor. |
| Box detail inputs | `input[name="seal_input"]`, `input[name="gbw_input"]`, `input[name="tbw_input"]` | The four box inputs in the inspected row shared the same DOM `id`, so use `name` scoped to the box row. |
| Offer action | `getByRole('button', { name: 'Offer This LOT For Sale' })` | Present on the pending lot; later offer controls unverified. |
| Cancellation | **More Options** button → `getByRole('listitem').filter({ hasText: 'Cancel LOT' })` → `getByRole('dialog', { name: 'Cancel LOT' })` | The dialog has a rich text reason editor and two distinct buttons, **Cancel** and **Cancel LOT**. |

The term sheet also displays a yard/shipping contact card and a **Boxes in this LOT** list with box, yard, unit count, FEU, appraisal, seal, gross/tare/net weight, comments, and action columns. Contact details and record identifiers are omitted from this report.

## Requests, resources, and console

| Observation | Result |
| --- | --- |
| Ready-for-sale box listing | `GET /api/v2/list_of_ready_for_sale_per_seller/…` returned HTTP 200; four box rows rendered. The displayed totals matched the four visible rows: 15 units and 9.25 FEU. Response-body comparison was unavailable from the MCP request inspector. |
| Existing pending lot detail | `GET /api/v2/list_of_box_with_bid_and_decision?...`, `GET /shipping-information-list/…`, and `GET /api/v1/transaction_assistance/…` returned HTTP 200. Their response data could not be reconciled with the UI from the available inspector output. |
| Supporting resources | `/holidays.txt`, `/state.txt`, and `/api/v4/pgm_logs/` returned HTTP 200. Cloudflare RUM returned HTTP 204. |
| Mutating endpoints | No save, offer, or cancellation request was triggered. Endpoint paths, payloads, response statuses, and persistence remain unverified. |
| Console | No errors were reported. Opening the two dialogs produced the SweetAlert2 warning `Unknown parameter "closeOnConfirm"`. Repeated `AudioContext was not allowed to start` warnings came from the browser-UUID script before user interaction. |

The visible header logo and user icon loaded at desktop size and at a 390 × 844 viewport. The header logo was roughly 135 × 25 CSS pixels on desktop and 115 × 21 on mobile, with the same proportions as its source image; no clipping was observed in those elements. Both images had empty `alt` text. A hidden image element on `/create_lot` had no loaded image source, but it was not displayed. No `<video>`, `<audio>`, or `<iframe>` was present in the inspected create or term-sheet views, so playback controls were not applicable. The mobile term-sheet page's document width stayed within the 390 CSS pixel viewport; the full form layout was not visually certified beyond the inspected elements.

## Issues, gaps, and limits

- **Recorded data is stale.** Neither numeric box ID in Codegen appeared in the current ready-box list. The workflow cannot replay exactly against today's staging fixture.
- **Recorded date is stale.** The start-date picker showed December 17 disabled on December 18. A hardcoded day number can also select the wrong month after rollover.
- **Fragile recorded locators.** The generated `dp…` date ID had changed. The notes `nth(4)` locator depends on text-field order. Four box-detail inputs on the inspected term sheet reused one DOM ID, making that ID unsuitable for a unique locator.
- **Accessibility gaps.** Ready-box selection checkboxes had no accessible names; the visible header images had empty `alt` text. The logo may be decorative, but its intent was not established.
- **Confirmation wording.** The **Create a LOT** dialog says a lot will be created from the chosen boxes but does not list those boxes, so the selection cannot be reviewed within the dialog.
- **Recorded script contains inline sign-in values.** The original Codegen file should use the existing SCA environment variables before any later execution. The values are not reproduced here.
- **Codegen focus noise.** Repeated Username clicks, standalone text clicks before checking controls, a CapsLock press in the cancel recording, and the extra click before most fills do not establish a distinct business state in the observed UI. The recorded Tab does move focus and may be useful for a dedicated keyboard check.
- **Unverified.** Save, term entry persistence, offer validation and confirmation, sale publication, cancellation reason validation, cancellation success, API/UI reconciliation for those transitions, and database effects require a separately authorized data-changing exploration or test run.

## Screenshot evidence

- [Create a LOT confirmation](../screen_shots/posting-lot-process-exploration/create-lot-confirmation-20261218.png)
- [Cancel LOT dialog](../screen_shots/posting-lot-process-exploration/cancel-lot-dialog-20261218.png)

Both screenshots are cropped to the dialogs and omit seller identifiers. No test plan, automation script, or test execution was produced for this exploration request.
