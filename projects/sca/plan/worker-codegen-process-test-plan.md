# SCA Worker Codegen Process Test Plan

**Status:** Approved by the QA Engineer. On December 18, 2026, the Seller account owner authorized Worker Save submissions for SCA-WORKER-05–09 in staging, use of unique synthetic `example.com` addresses without mailbox delivery, and retention of generated Worker accounts. No cleanup owner or cleanup procedure is required for this run. The Save cases are now scripted in the existing Worker spec. Review and execution evidence are recorded separately.

## Scope, source, and dependencies

Use the [worker Codegen exploration](../exploration/worker-codegen-process-exploration-20261218.md) and the recorded `tests/sca/seller/worker/worker.spec.ts` as the process reference. Cover **Edit Workers → Add Worker**, field entry and editing, Clear, validation and error dialogs, successful creation, list verification, responsive presentation, and relevant requests. Preserve the recorded business sequence while removing redundant focus clicks from future automation unless a keyboard case needs them. Do not replay the recorded final username: it already appears in the current worker list.

Use `SCA_BASE_URL`, `SCA_USERNAME`, and `SCA_PASSWORD` from the root `.env` for the authorized seller account. Generate a unique synthetic `example.com` address, password, username suffix, and fictional 202-555-01xx mobile candidate at runtime for Save cases. Mailbox delivery is out of scope unless the application requires verification; block only that dependent scenario if encountered. Never put passwords in source, reports, traces, or screenshots. The transient no-save cases may use an `example.invalid` email and a non-secret demonstration string in the Password field. Start each case in a fresh browser context. Use an existing synthetic QA Worker row only as the duplicate fixture; do not modify that account. The user authorized generated accounts to remain in staging.

The observed worker-list request was `GET /api/list_of_worker/…` with HTTP 200. Its response body was unavailable through the MCP inspector. The Save exploration observed `POST /api/v2/add-worker`, HTTP 200 and JSON `{"Message":202,"Result":"Success"}` for creation, and HTTP 200 with business errors 404/403 for duplicate username/email. Capture the request fields and response body during the authorized run without logging secret values, and compare the created worker's safe fields with the list UI. Do not assume an **ERROR!** dialog proves a particular server-side cause. No database validation is planned without authorized read-only access and a confirmed schema mapping.

## Proposed cases

### SCA-WORKER-01 — Open the current worker list

**Priority:** P1. **Type:** Positive, read-only.

**Steps:** Sign in as the configured seller, choose Seller Account, click **Edit Workers**, and capture the worker-list response before navigation. Inspect the page title, headings, worker rows, **Add Worker**, and **View Deactivated Accounts**.

**Expected:** Navigation reaches `/edit_worker`; the Dashboard link remains available; the list request returns HTTP 200; each rendered row has the observed identity, contact, and Action columns. Compare row count and safe fields with the response from the same run when a confirmed response mapping is available. Do not assert that the current three-row fixture is permanent.

### SCA-WORKER-02 — Open Add Worker and inspect initial state

**Priority:** P1. **Type:** Positive, read-only.

**Steps:** From the worker list, click **Add Worker**. Inspect the heading, six fields, **Clear**, **Save Worker Info**, and the initial User Name value.

**Expected:** Navigation reaches `/add_worker`. Last Name, First Name, E-mail Address, Password, and Mobile Number start empty. User Name starts with the seller-specific prefix observed in exploration. All six fields and both actions are visible. No worker-save request occurs on page load.

### SCA-WORKER-03 — Recorded entry and editing order without Save

**Priority:** P1. **Type:** Positive, field integrity, read-only.

**Steps:** Follow the Codegen field order: enter Last Name, First Name, User Name, and a synthetic E-mail Address; press Tab; enter a non-secret demonstration Password; click Mobile Number without filling it; then edit Last Name and First Name. Read the field values and focus after each meaningful transition. Stop before Save.

**Expected:** The entered values remain in their respective fields after focus changes; Mobile Number remains empty. Tab from E-mail Address moves to Password according to the observed `tabindex` sequence. No worker-save request is made. The exact recorded duplicate data is not needed to verify field-entry behavior.

### SCA-WORKER-04 — Clear discards transient entries

**Priority:** P1. **Type:** Positive and known issue, read-only.

**Steps:** Complete SCA-WORKER-03 and click **Clear**. Inspect all six values, URL, and requests.

**Expected:** No worker-save request occurs and the URL stays `/add_worker`. Clear should remove transient entries from all fields, with User Name returning to its initial seller prefix if that prefix is intentional. Exploration found that the full entered User Name remained while five other fields emptied; retain this as a failure if reproduced, rather than weakening the expected reset behavior.

### SCA-WORKER-05 — Empty and missing-field validation

**Priority:** P1. **Type:** Negative, save boundary. **Requirement status:** Exact required fields and feedback were not observed.

**Steps:** In separate fresh contexts, attempt **Save Worker Info** with all fields empty, then with each of Last Name, First Name, User Name, E-mail Address, Password, and Mobile Number omitted from otherwise synthetic complete data. Capture any dialog and request before leaving the page.

**Expected:** An incomplete submission must not create a worker. Record the field or dialog feedback and the request status. Confirm which fields are truly required and the exact message before making text or placement a pass criterion; none of the inspected inputs had a native `required` attribute.

### SCA-WORKER-06 — Username conflict and first recorded error

**Priority:** P1. **Type:** Negative, data-changing attempt. **Requirement status:** Codegen expected **ERROR!**, but the cause was not verified.

**Steps:** Enter a username belonging to a dedicated existing QA worker while using a distinct approved QA email and otherwise valid fixture values. Click **Save Worker Info** once. Inspect the response, **ERROR!** dialog if shown, and worker-list state; dismiss with **Back** if available.

**Expected:** A duplicate username does not create a second worker. A clear error is presented, and the submitted values remain available for correction after dismissal. The exact error title and backend status must be confirmed on the approved first run; do not infer uniqueness merely from Codegen's assertion.

### SCA-WORKER-07 — Email conflict and second recorded error

**Priority:** P1. **Type:** Negative, data-changing attempt. **Requirement status:** Email uniqueness was not verified.

**Steps:** Use a unique QA username and the email of a dedicated existing QA worker. Complete other fields with approved synthetic values and click Save. Capture the response and any **ERROR!** dialog, then dismiss it safely.

**Expected:** If email must be unique, no second worker is created and the user receives actionable feedback. If the product permits shared email addresses, document that behavior and revise the expected result before scripting a strict failure assertion. No existing account is edited by this case.

### SCA-WORKER-08 — Correct conflicts and create one QA worker

**Priority:** P1. **Type:** Positive, data-changing.

**Steps:** Use a new QA worker username, approved QA-controlled email, environment-provided password and mobile number, and synthetic names. Register the save response listener before clicking **Save Worker Info** once. Inspect the outcome, return to the current worker list, and find the new worker by its unique username.

**Expected:** Exactly one save request completes successfully; a visible success message appears; the worker list contains one matching record whose safe name, username, email, and mobile fields match the submitted data and response. No password is present in the list, logs, or report. The Save exploration observed navigation to the list without a visible success message; retain the feedback assertion and report a defect if it is absent. Record the generated account identifier for reproducibility; the user authorized it to remain in staging.

### SCA-WORKER-09 — Email format and username input boundaries

**Priority:** P2. **Type:** Negative and boundary.

**Steps:** Without saving, enter malformed email text and usernames with spaces, empty suffix, and unusually long suffix. Inspect the value after typing and blur. For server enforcement, use dedicated QA data and an approved save attempt only after accepted lengths and formats are confirmed.

**Expected:** The UI should communicate invalid email and username rules before creating an account. The observed User Name keypress handler rejected spaces; pasted spaces and length limits remain unverified. The E-mail Address input was `type=text`, so native email validation cannot be assumed. Exact allowed lengths and server messages need product confirmation.

### SCA-WORKER-10 — Mobile Number input boundaries

**Priority:** P2. **Type:** Boundary, read-only until Save is separately approved.

**Steps:** In a fresh Add Worker form, type digits, letters, punctuation, and a pasted mixed value into Mobile Number. Move focus and inspect the retained value. Do not Save in the read-only portion.

**Expected:** Typed non-digits are rejected by the observed keypress handler; pasted or programmatically entered values need inspection because keypress filtering may not cover them. Confirm accepted length, country format, and whether the field is required before asserting those rules. Report the duplicate `name="EmailW"` attribute if still present.

### SCA-WORKER-11 — Password masking and evidence hygiene

**Priority:** P1. **Type:** Security and accessibility, read-only.

**Steps:** Inspect the Password field's DOM type and visible rendering with a non-secret demonstration string. Check its accessible name and tab order. Do not enter a real or reusable password for this case and do not include secret input in screenshots.

**Expected:** Password characters are masked by a `type=password` control while the field remains correctly named and keyboard reachable. Exploration found `type=text` and a visibly readable demonstration value; this is an expected current failure. Future save cases must inject an environment-provided password without exposing it in Playwright logs or evidence.

### SCA-WORKER-12 — Narrow layout, images, and media `@mobile`

**Priority:** P2. **Type:** Responsive and resource, read-only.

**Steps:** On the configured mobile projects, open the worker list and Add Worker form. Measure each input's right edge against the viewport and verify that all fields and actions remain reachable. Inspect visible logo and user-icon loading, proportions, and accessible text. Inventory embedded media.

**Expected:** All six fields and both actions fit or can be reached without clipping; visible images load and retain their proportions. Exploration measured Mobile Number to x=438 px at a 390 px viewport while the document width remained 390 px, so the element-level check should expose this issue. No video, audio, or iframe was present in the inspected scope.

### SCA-WORKER-13 — Console, network, and no-save boundary

**Priority:** P2. **Type:** Stability, read-only.

**Steps:** Capture console errors, failed requests, and non-GET worker requests from worker-list navigation through field entry and Clear. Register listeners before navigation and interaction.

**Expected:** Required list and page resources load without an uncaught error. Field entry and Clear do not send a worker-save request. Exploration showed no console error or warning and a worker-list HTTP 200 response; preserve any new failures as evidence instead of hiding them.

## Review decisions before scripting

- Confirm the required fields, email and username uniqueness rules, allowed username length, mobile-number length/format, and precise error/success feedback.
- The Seller account owner authorized synthetic `example.com` addresses, generated passwords and mobile candidates, existing synthetic QA rows as duplicate fixtures, Save submissions in staging, and retention of generated accounts. Do not reuse the recorded final username or password.
- Confirm the worker-save API response contract and safe field mapping during an approved data-changing check. Keep password values out of request logging, traces, screenshots, and reports.
- The Codegen script ends after its third Save click and does not verify the final state. SCA-WORKER-08 adds an explicit post-save list check so a successful creation is supported by evidence.

## Approval checkpoint

Present this plan for QA Engineer approval before scripting. After approval, review scripts against these cases and present them for separate approval before execution. Save future source results and a run-specific Playwright HTML report under `projects/sca/results/<run-id>/`, screenshots under `projects/sca/screen_shots/<run-id>/`, and provide the direct report link only after an actual execution.

## Updated POST test-data practice

The updated `prompts/random-test-data.md` requires actual API requests for backend validation and labeled mocked responses for frontend response handling. SCA-WORKER-06 and 07 now have separate backend and UI variants: the backend variants send an actual duplicate POST using an existing generated QA Worker as the conflict fixture and check that the Worker List count is unchanged; the UI variants intercept a unique valid form submission and fulfill the observed duplicate response without contacting the backend. Mocked UI outcomes must never be reported as backend validation. SCA-WORKER-08 remains the one intended actual creation case. SCA-WORKER-05 and the current SCA-WORKER-09 Save variants verify client-side rejection and no POST; they do not establish direct server-side enforcement of malformed values. No rollback or dry-run capability has been confirmed, so no extra direct malformed-value POST is added while generated accounts cannot be deleted.
