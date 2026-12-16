# SCA Inventory Help Test Plan

**Status:** Approved by the QA Engineer in this conversation. Script review and a separate execution approval remain required.

## Scope, data, and dependencies

Use the [Inventory Help exploration](../exploration/inventory-help-codegen-exploration.md) and the recorded `tests/sca/inventory-help/inventory-help.spec.ts` as the process reference. Cover the public `/inventory-help` form through its confirmation dialog, cancellation, field validation, responsive presentation, and relevant page resources. The recorded flow ends when **Submit Message** opens the dialog. Final **Submit**, backend delivery, email notification, and record deletion are outside this plan until a safe staging submission procedure and expected response are confirmed.

Use `SCA_BASE_URL` from the root environment configuration; no account credentials were needed in exploration. Use synthetic values only. The recorded values are `Delete a Single Unit`, `asdas`, `1111`, `Test Company`, `Test Name`, `Test@email.com`, `(532) 423-42343`, and `Test Text`. The phone and SIC inputs masked those entries to `(532) 423-4234` and `111` in the explored browser. Do not use a real box number, SIC, personal email, or phone number. Start each case in a fresh browser context. Run desktop cases on the five configured desktop projects after the normal approvals; tag the mobile layout case `@mobile` for the configured mobile projects.

Only the page document and static resources were observed in network traffic. No Inventory Help submission endpoint or response schema was observed. API checks in this plan cover the document response and the absence of a submission request before final confirmation. No database check is planned without authorized read-only access and a confirmed schema mapping.

## Proposed cases

### SCA-IH-01 — Public page and form load

**Priority:** P1. **Type:** Positive.

**Steps:** Open `${SCA_BASE_URL}/inventory-help` in a fresh context. Inspect the page title, form fields, issue selector, and **Submit Message** button. Capture the main document response.

**Expected:** The document returns HTTP 200; the browser stays on `/inventory-help`; the title is `Talk to us! - Inventory Help`; all eight recorded fields and the submit action are visible and usable. No sign-in prerequisite appears. This was observed in Chromium.

### SCA-IH-02 — Recorded field-entry sequence and focus

**Priority:** P1. **Type:** Positive, data transformation.

**Steps:** Follow the Codegen order exactly: select `Delete a Single Unit`; click and fill Box, SIC, Company, and Name; press Tab; fill Email; press Tab; fill Contact Number; Shift-click and fill Notes. Use the recorded synthetic values and inspect each field after entry.

**Expected:** The selector retains `Delete a Single Unit`; Box retains underlying value `asdas` and may render uppercase; Company, Name, Email, and Notes retain their entries; the first Tab focuses Email and the second focuses Contact Number. The explored Chromium session stored `111` for SIC and `(532) 423-4234` for phone. Confirm these mask results in each browser and report differences rather than changing the recorded inputs to force agreement.

### SCA-IH-03 — First submit opens confirmation without sending

**Priority:** P1. **Type:** Positive, API boundary.

**Steps:** Complete SCA-IH-02. Register a network observer before clicking **Submit Message**. Click it once and inspect the dialog, URL, and requests.

**Expected:** One `Inventory Help` dialog appears with the observed confirmation text and distinct **Cancel** and **Submit** controls. The URL stays `/inventory-help`. No Inventory Help data-submission request occurs before the dialog's final **Submit** is activated. A Cloudflare RUM request does not count as an Inventory Help submission.

### SCA-IH-04 — Cancel confirmation preserves work

**Priority:** P1. **Type:** Positive, cancellation.

**Steps:** Complete SCA-IH-03, click **Cancel**, then read every form value and review requests.

**Expected:** The dialog closes, the URL remains `/inventory-help`, all current values remain editable, and no Inventory Help submission request occurs. The explored page met these visible outcomes but logged a `workerContactUs.js:219` `status` TypeError; retain this as a separate defect check.

### SCA-IH-05 — Required fields and invalid email

**Priority:** P1. **Type:** Negative. **Requirement status:** Visible required markers and `type=email` are confirmed; the intended validation messages and stage of enforcement are unconfirmed.

**Steps:** In separate fresh contexts, attempt **Submit Message** with (a) all fields empty, (b) Issue omitted, (c) Box omitted, (d) Email omitted, (e) Contact Number omitted, and (f) malformed email such as `not-an-email`. Record any field feedback, whether the confirmation dialog appears, and whether a submission request occurs. Do not press the dialog's final **Submit**.

**Expected:** The page must not send a request before final confirmation. Record the actual feedback for each marked required field and malformed email. The exact error text and whether initial confirmation should be blocked require QA/product confirmation before they become pass criteria; the explored DOM did not use native `required` attributes.

### SCA-IH-06 — Box identifier length and character handling

**Priority:** P1. **Type:** Negative, boundary. **Requirement status:** `maxlength=5` is confirmed; whether letters are valid box identifiers is unconfirmed.

**Steps:** Enter four, five, and six characters into Box in separate fresh contexts. Include a five-letter value such as recorded `asdas`. Read the stored value and first-click feedback without final submission.

**Expected:** No stored value exceeds five characters. Record whether a short or alphabetic value reaches confirmation and any visible validation. The recorded five-letter value did reach confirmation in Chromium. Numeric-only and exactly-five-digit acceptance criteria need a confirmed business rule before these observations are judged as pass or fail.

### SCA-IH-07 — SIC and phone mask boundaries

**Priority:** P2. **Type:** Boundary, data integrity.

**Steps:** In fresh contexts, enter the recorded `1111` SIC and 11-digit phone sample, then enter valid-looking values at the apparent mask lengths. Inspect displayed and underlying values before **Submit Message**. Do not send a message.

**Expected:** The input must make any truncation visible and retain a consistent value after focus moves. In Chromium, the recorded entries became `111` and `(532) 423-4234`. Allowed SIC format and phone length need confirmation before asserting that the truncation itself is a defect.

### SCA-IH-08 — Optional SIC, company, name, and notes

**Priority:** P2. **Type:** Edge, positive. **Requirement status:** The QA Engineer confirmed SIC # is optional. Company and Name are visually marked optional; Notes has no required marker.

**Steps:** Fill Issue, Box, Email, and Contact Number with synthetic data. Leave SIC #, Company, Name, and Notes empty; click **Submit Message**. Repeat with Notes populated, including the recorded Shift-click, and inspect the dialog and retained values after Cancel. Check that SIC # stays empty throughout.

**Expected:** SIC # and the other optional fields can remain empty through the first confirmation step. SIC # remains empty after Cancel, and populated Notes remain unchanged after Cancel. No final submission occurs.

### SCA-IH-09 — Form and logo accessibility

**Priority:** P2. **Type:** Accessibility.

**Steps:** Inspect the accessible name of each recorded field, the prominent logo link, and the confirmation dialog. Navigate the recorded Name → Email → Contact Number sequence with Tab.

**Expected:** Each field and actionable logo link has a meaningful accessible name matching its visible purpose; dialog buttons are individually identifiable; focus follows a usable order. The explored fields and logo link lacked names, so this case is expected to expose a current accessibility defect. Tab order for Name, Email, and Contact Number was observed.

### SCA-IH-10 — Mobile form and visual resources `@mobile`

**Priority:** P2. **Type:** Responsive, resource loading.

**Steps:** Open the page in each configured mobile project. Inspect the complete form, selector, submit control, contact section, and visible logo images. Review image responses and dimensions. Do not submit.

**Expected:** Controls remain reachable within the viewport without document-level horizontal overflow; visible images load and retain their proportions. The selected issue remains available even if native select text is visually shortened. Chromium at 390 × 844 showed a 390-pixel document width and loaded proportionate images. Other mobile engines are unverified.

### SCA-IH-11 — Page errors and failed requests

**Priority:** P2. **Type:** Stability, known defects.

**Steps:** In a fresh context, capture console errors and failed requests on load, on opening confirmation, and after Cancel. Keep the network observer active through each stage.

**Expected:** Form interactions should complete without uncaught page errors or failed required resources. Current exploration captured the `helper.js:112` `noWeekends` TypeError on load, a SweetAlert2 `closeOnConfirm` warning on confirmation, and the `workerContactUs.js:219` `status` TypeError after Cancel. Report their presence as failures without suppressing them or weakening the check merely to pass.

## Review decisions before scripting

- Confirm whether Box must be exactly five numeric digits and whether a short or alphabetic value should be blocked before the confirmation dialog.
- Confirm the intended SIC format, phone length, and whether silently dropping extra input is acceptable.
- Confirm the required-field and invalid-email feedback text and whether it belongs before or after the first confirmation step.
- Decide whether any *final* **Submit** check is needed in a later plan. That would require approved synthetic records, a safe staging submission procedure, and the expected API response and UI outcome.

## Approval checkpoint

After QA Engineer approval of this plan, review the existing Codegen file and the project configuration before scripting. Present any scripts for separate review and approval before executing application tests. Keep any future execution evidence in `projects/sca/results/<run-id>/` and screenshots in `projects/sca/screen_shots/<run-id>/`.
