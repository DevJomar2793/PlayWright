# SCA Posting LOT Process Test Plan

**Status:** Approved by the QA Engineer. Current scripting scope is read-only cases only, as directed in this conversation. Script review and separate execution approval remain required.

## Scope and test data

Use the [December 18 Codegen exploration](../exploration/posting-lot-process-codegen-exploration-20261218.md) and the existing `tests/sca/seller/posting-lot-process/posting-lot.spec.ts` as references. Cover seller sign-in, ready-box selection, lot creation, the pending-lot term sheet, offering for sale, and cancellation. Preserve the recorded business sequence, while replacing stale box IDs, dates, and generated element IDs with current fixture data and stable locators. Keep **Posting LOT Process** and **Cancel LOT** as separate, independent flows.

Use `SCA_BASE_URL`, `SCA_USERNAME`, and `SCA_PASSWORD` from the repository-root `.env`. Do not copy credentials or customer contact details into tests or evidence. Use a dedicated seller staging account and boxes specifically allocated to QA. For each mutating case, reserve one distinct closed, ready-for-sale box; never select an arbitrary live box. Generate a unique test marker for notes or cancellation reason. Record selected box and created lot identifiers privately for cleanup and reconciliation, but redact them from shared screenshots and reports. Dates must be derived from the staging application's clock and selected from enabled calendar days, with start < end < award date if that is the confirmed business rule.

Run read-only desktop cases on the five configured desktop projects. Cases that create, offer, or cancel a lot require a separate allocated box per browser and explicit QA approval of the data-changing execution. Run the mobile case only on the configured mobile projects using `@mobile`. Each case uses a fresh context. A lot created for one case must not be reused by another case unless the fixture contract explicitly makes that dependency safe. Do not cancel an existing non-test lot to clean up.

The observed ready-box listing used `GET /api/v2/list_of_ready_for_sale_per_seller/…`; the pending-lot page used `GET /api/v2/list_of_box_with_bid_and_decision?...`, `GET /shipping-information-list/…`, and `GET /api/v1/transaction_assistance/…`, all with HTTP 200. Save, offer, and cancellation endpoints and their response contracts were not observed. Capture those responses during an approved exploratory execution before locking assertions to their paths or payloads. Database validation is out of scope without authorized read-only access and a confirmed schema mapping.

## Proposed cases

### SCA-LOT-01 — Seller entry and Create a LOT navigation

**Priority:** P1. **Type:** Positive, read-only.

**Steps:** Open the configured SCA base URL in a fresh context. Sign in with the seller fixture, choose **Seller Account**, verify the dashboard, then open **Create a LOT**.

**Expected:** Sign-in reaches `/account_selection`; Seller Account reaches `/dashboard`; **Create a LOT** reaches `/create_lot`; the dashboard link and create-lot heading are visible. Missing credentials or missing seller access block this case rather than creating substitute credentials.

### SCA-LOT-02 — Ready-box listing, rows, and totals

**Priority:** P1. **Type:** Positive, API and UI, read-only.

**Steps:** Before opening `/create_lot`, register a listener for the ready-for-sale request. Inspect the list headings, each rendered row, and the total line after loading. Compare row count, box identity, units, FEU, and appraisal values with the same response when its body is available.

**Expected:** The listing request succeeds with HTTP 200. The page presents closed boxes ready for sale and totals that equal its rendered rows. API-to-UI field assertions require a readable response body and confirmed field mapping; otherwise record that comparison as blocked, not passed. An empty fixture should display a meaningful empty state, with its exact wording confirmed before scripting.

### SCA-LOT-03 — Box selection and removal

**Priority:** P1. **Type:** Positive and edge, read-only UI state.

**Steps:** Select one allocated ready box by its row, inspect the checked state and **Selected Boxes for LOT** row and totals, then uncheck it. Repeat with two allocated boxes only if the fixture provides two.

**Expected:** Selection adds only the chosen box and its values to the selected list; deselection removes it and restores zero selected totals. For two boxes, displayed totals equal the sum of the selected rows. No create-lot write request occurs during checkbox toggling. The case is blocked if allocated boxes are unavailable.

### SCA-LOT-04 — Empty selection handling

**Priority:** P1. **Type:** Negative, read-only until confirmation.

**Steps:** With no selected boxes, click **Specify LOT Terms and Post on…**. Inspect any validation text or dialog and monitor for a create request. Dismiss any dialog without saving.

**Expected:** No lot is created with zero boxes. The exact validation presentation was not observed and needs QA/product confirmation before being made an exact-text assertion. Any creation request or newly created lot for zero boxes is a defect.

### SCA-LOT-05 — Create confirmation and safe dismissal

**Priority:** P1. **Type:** Positive, cancellation, read-only.

**Steps:** Select an allocated box. Click **Specify LOT Terms and Post on…**. Inspect the **Create a LOT** dialog, then click its **Cancel** button. Inspect the URL, selected rows, and requests.

**Expected:** The dialog offers distinct **Cancel** and **Save and Go to Term Sheet** actions. Cancel closes it, leaves the browser on `/create_lot`, preserves the current selection, and sends no create-lot request. The observed dialog did not list selected box identities; record that usability issue rather than expecting such a summary.

### SCA-LOT-06 — Save a pending lot and open its term sheet

**Priority:** P1. **Type:** Positive, data-changing.

**Steps:** With one allocated QA box selected, open the creation dialog, click **Save and Go to Term Sheet** once, capture the resulting response and URL, and inspect the pending-lot heading and box list. Revisit **View My LOTS** and locate the created lot using the privately recorded identifier.

**Expected:** Exactly one lot is created from the chosen box; navigation reaches its term sheet; its state is **PENDING**; the box list and unit/FEU totals correspond to the selected box; the lot appears once in **View My LOTS**. The save endpoint, response fields, and whether the box disappears from the ready list require confirmation from the approved first run. Do not assert an unobserved status code beyond successful HTTP semantics until the contract is captured.

### SCA-LOT-07 — Date picker and date-order boundaries

**Priority:** P1. **Type:** Boundary and negative, pending term sheet.

**Steps:** On a dedicated pending QA lot, open the start, end, and award calendars using `#bidstarts`, `input[name="bidends"]`, and `input[name="bidac"]`. Inspect disabled past dates and select enabled future dates. In separate fresh lots or resettable fixtures, attempt an end date before start, an award date before end, and equal dates. Stop before final offer if validation behavior is unknown.

**Expected:** The picker cannot select disabled past days; selected dates remain visible in their fields. Invalid ordering must not publish a lot. The allowed equality rules, time cutoffs, and precise feedback were not explored; confirm them before scripting a pass/fail assertion. Never hardcode Codegen's day **17** or generated `dp…` IDs.

### SCA-LOT-08 — Seller terms and box-detail entry

**Priority:** P1. **Type:** Positive, field integrity, pending term sheet.

**Steps:** On a dedicated pending QA lot, select the recorded Unit Bid and Assay Bid options; the two recorded payment options; Paid by Seller, Normal Business Hours, Seller will assist; Transaction Assistance and Buyer Inspects at Seller's Location. Fill the notes editor, special-term checkbox, seal, gross/tare weights, and bid reserve using synthetic values. Read each field back before any final offer.

**Expected:** The chosen checkboxes are checked, each radio group has only its selected option, and entered notes and numbers remain visible. Use names scoped to the box row for seal and weights. The recorded strings `N/A1` and `1N/A` are not assumed valid weight values; acceptable format and the net-weight rule need confirmation. The special-term checkbox should be used only when the notes actually state a specific buyer condition.

### SCA-LOT-09 — Incomplete or invalid seller terms

**Priority:** P1. **Type:** Negative, boundary, pending term sheet.

**Steps:** In separate resettable QA fixtures, leave each required term group empty, omit dates, enter a nonnumeric reserve or invalid weight, and try a gross weight less than tare weight. Click **Offer This LOT For Sale** while monitoring requests, then stop at the earliest confirmation boundary.

**Expected:** Invalid or incomplete terms must not publish the lot. The page states that all sections need a value or selected option, but exact required groups, numeric rules, and validation text were not verified; confirm these rules before scripting. Record whether validation occurs before the confirmation checkbox or at a later step.

### SCA-LOT-10 — Offer confirmation without publishing

**Priority:** P1. **Type:** Positive, confirmation boundary.

**Steps:** On a fully populated QA pending lot, click **Offer This LOT For Sale**, inspect the confirmation checkbox, select it, click **Proceed**, and inspect the **Offer LOT For Sale** dialog. Dismiss it using a non-publishing control if one exists; otherwise stop without clicking **Offer for Sale**.

**Expected:** The confirmation sequence matches the recorded order, and no offer request occurs before the final **Offer for Sale** action. Checkbox, dialog content, dismissal behavior, and request boundary remain unverified and must be confirmed in the approved first run. If no safe dismissal exists, close the context and record that limit.

### SCA-LOT-11 — Publish an allocated lot

**Priority:** P1. **Type:** Positive, data-changing.

**Steps:** Complete a valid term sheet on a dedicated QA lot. Register the offer response listener before clicking **Offer for Sale** in the final dialog. Inspect the resulting lot status, **View My LOTS** row, and relevant marketplace listing using the created lot identifier.

**Expected:** One successful offer request is made; the lot changes from **PENDING** to **FOR SALE** or the confirmed published label; the same lot appears with a consistent status in the seller view and marketplace. The offer API path, business status, timing, and exact final label require confirmation from the first approved execution. Do not publish an existing non-test pending lot.

### SCA-LOT-12 — Cancellation dialog and safe dismissal

**Priority:** P1. **Type:** Positive, read-only confirmation.

**Steps:** On a dedicated pending QA lot, open **More Options → Cancel LOT**. Inspect the dialog, reason editor, and two buttons. Click **Cancel** and recheck the lot status and requests.

**Expected:** The dialog warns that the lot will be cancelled, provides an editable reason, and distinguishes **Cancel** from **Cancel LOT**. Cancel dismisses the dialog and leaves the lot pending without a cancellation request. This dismissal was observed on an existing pending lot in exploration.

### SCA-LOT-13 — Cancellation reason and final cancellation

**Priority:** P1. **Type:** Negative and positive, data-changing.

**Steps:** On a dedicated QA lot created for cancellation, first attempt **Cancel LOT** with an empty reason and inspect validation. Then enter a synthetic unique reason, click **Cancel LOT** once, capture the response and any **OK** acknowledgement, and check the lot in **View My LOTS**.

**Expected:** A non-test lot is never affected. The final cancellation request succeeds for the QA lot, acknowledgement is shown if that is the confirmed UI flow, and its status changes consistently in the seller listing. Whether a reason is mandatory, exact confirmation text, cancellation API contract, and the final status label are unverified and need confirmation before scripting exact assertions.

### SCA-LOT-14 — Visual resources, media, and mobile reachability `@mobile`

**Priority:** P2. **Type:** Responsive, resource, accessibility, read-only.

**Steps:** On configured mobile projects, inspect `/create_lot` and a QA pending term sheet at a narrow viewport. Check access to box selection, term fields, action buttons, images, and any embedded media. Capture visible image resource responses and dimensions. Inspect accessible names of the ready-box controls and logo.

**Expected:** Relevant controls remain reachable without document-level horizontal overflow; visible images load and keep their proportions. The explored Chromium viewport had loaded header images and no video, audio, or iframe. Ready-box checkboxes and the logo lacked accessible names; retain those as findings. Other mobile engines and the complete narrow form layout remain unverified.

### SCA-LOT-15 — Console and required-network stability

**Priority:** P2. **Type:** Stability, read-only.

**Steps:** Capture console errors/warnings and failed requests from sign-in through Create a LOT, creation confirmation and dismissal, pending term sheet load, and cancellation dialog dismissal. Correlate required UI data with its request status.

**Expected:** Required documents, listing, and pending-lot data requests succeed; no uncaught page error blocks the workflow. The explored session showed no console errors and did show SweetAlert2 `closeOnConfirm` and browser `AudioContext` warnings. Preserve these warnings in evidence and classify any new failed request by its effect on the flow.

## Decisions and approval checkpoint

For the current script pass, implement SCA-LOT-01 through SCA-LOT-05, SCA-LOT-12, SCA-LOT-14, and SCA-LOT-15. Leave SCA-LOT-06 through SCA-LOT-11 and SCA-LOT-13 unimplemented until dedicated QA boxes and data-changing execution are approved. The read-only date inspection in SCA-LOT-14 may view a pending lot, but must not fill or save seller terms. For a later mutating pass, choose the earliest enabled start date, then the earliest enabled end date after it, then the earliest enabled award date after that. Proposed synthetic entries are reserve `2000.00`, gross weight `100.00` lb, tare weight `10.00` lb, and net weight `90.00` lb if net weight is editable. Use `QA automation cancellation <UTC timestamp>` as the cancellation reason. These are test data proposals, not confirmed server rules; verify formatting, date order, and any automatic net-weight calculation before making them pass criteria.

Before scripting cases with exact validation assertions, confirm: which term groups are mandatory; date order and equality rules; accepted reserve and weight formats; whether cancellation reason is required; and the exact success states for save, offer, and cancel. Confirm the allocated QA boxes, the permitted staging data changes, and how created lots will be cleaned up without touching unrelated records. If the fixture or confirmation is unavailable, mark dependent cases **blocked**.

After QA Engineer approval of this plan, script the cases in `tests/sca/seller/posting-lot-process/`, review the script against the plan, and present it for separate approval before execution. Preserve future execution evidence in `projects/sca/results/<run-id>/` and screenshots in `projects/sca/screen_shots/<run-id>/`; generate the standalone result report only from an actual approved execution.
