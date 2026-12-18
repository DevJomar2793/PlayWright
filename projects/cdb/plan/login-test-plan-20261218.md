# CDB login test plan — 2026-12-18

Status: proposed; awaiting QA approval. Reference: prompts/explore-and-test-planning.md adapted to Login. No Codegen reference; no automation scripts generated for this feature.

[Exploration](../exploration/login-exploration-20261218.md) · [Sanitized successful-login evidence](../results/login-exploration-20261218/authorized-login.json)

Scope: unauthenticated UI, native validation, navigation, responsive resources, and explicitly approved authentication checks. Observations are a baseline for review, not an invented product specification. Session mutations and failed-attempt effects must be bounded; no account creation, record editing, database tests, lockout testing or repeated login loops.

Environment: CDB_BASE_URL, CDB_USERNAME, CDB_PASSWORD from root .env. Report missing variable names only. Actual target must match https://cdb.dev.ckt.ph. Never output secret values, authentication headers/cookies, profile data, or password screenshots/traces/videos. Use fresh contexts, clear sensitive fields, and close sessions after testing.

Data: generate unique format-only example.com emails and boundary strings with recorded non-sensitive seed. Use authorized account solely for positive login. Do not reuse recorded credentials or create a duplicate account fixture. Passwords stay in memory and are excluded from evidence.

Browser proposal: five configured desktop projects for safe UI checks, explicit mobile projects for responsive cases. Credentialed cases run only in the specifically approved browser selection with no automatic retries. Expected native message wording is browser/locale dependent.

## CDB-LOGIN-01 — Initial UI and required fields

Priority: P1. Type: UI/functional.

Steps and data: Open /login without a session; inspect heading, labels, placeholders, field attributes and controls.

Expected / observed basis: Email and password required; email type=email with maxlength 254; password masked. No optional fields observed.

Dependencies, uncertainties and blockers: None; DOM limits are not server contracts.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-02 — Empty submission

Priority: P1. Type: Negative.

Steps and data: Leave both fields empty and submit while monitoring login requests.

Expected / observed basis: Email receives focus; native valueMissing is true. Observed Chromium message: Please fill out this field. No login request should be sent.

Dependencies, uncertainties and blockers: Exact native wording varies by browser and locale.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-03 — Missing password

Priority: P1. Type: Negative.

Steps and data: Generate a unique example.com email; leave password empty and submit.

Expected / observed basis: Password receives focus and exposes required-field validation; no authentication request.

Dependencies, uncertainties and blockers: Email is format-only synthetic data; no delivery needed.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-04 — Malformed email

Priority: P1. Type: Negative.

Steps and data: Use missing-at, missing-domain and malformed-domain addresses; submit with password empty.

Expected / observed basis: Email typeMismatch prevents submission. Only missing-at message is confirmed; record other messages.

Dependencies, uncertainties and blockers: Do not invent application-specific error strings.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-05 — Email whitespace

Priority: P2. Type: Edge.

Steps and data: Enter spaces only, then a valid-format address surrounded by spaces; inspect value and validity without backend submission.

Expected / observed basis: Whitespace-only becomes empty, as observed. Surrounding-space behavior must be recorded before an exact expectation is approved.

Dependencies, uncertainties and blockers: Surrounding whitespace normalization unverified.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-06 — Email length boundaries

Priority: P2. Type: Boundary.

Steps and data: Generate valid-format email strings of 253, 254 and 255 characters; compare typed/pasted input length and validity without submitting.

Expected / observed basis: DOM declares maxLength 254; verify actual entry behavior. Do not infer server length validation.

Dependencies, uncertainties and blockers: Use compliant local/domain segment lengths; server boundary tests require separate contract.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-07 — Password visibility

Priority: P1. Type: Functional/privacy.

Steps and data: With a synthetic secret held only in memory, toggle Show password then Hide password; inspect type and pressed state without screenshotting values.

Expected / observed basis: Type changes password→text→password; accessible action changes Show password/Hide password.

Dependencies, uncertainties and blockers: Empty-field toggle confirmed; populated retention still needs verification.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-08 — Keyboard and accessible feedback

Priority: P1. Type: Accessibility.

Steps and data: Navigate fields, toggle and submit using keyboard; inspect focus, labels, required state and validation association.

Expected / observed basis: Controls have observed accessible names and are keyboard operable; focus remains visible.

Dependencies, uncertainties and blockers: Full focus order, contrast and live error association not verified.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-09 — Successful login and API mapping

Priority: P1. Type: Positive/API.

Steps and data: Use CDB_USERNAME and CDB_PASSWORD directly from .env; register POST response listener first; capture sanitized field mapping, safe response business status and redirect.

Expected / observed basis: POST /api/session/login sends email/password, returns 200 and JSON with active/profile, then reaches /dashboard. Validate safe business values against UI without retaining tokens or profile data.

Dependencies, uncertainties and blockers: Earlier success confirmed status, keys and route only. Do not assume active value or a success toast. Credentialed execution budget: one attempt per approved run; select browser before executing.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-10 — Rejected login

Priority: P1. Type: Negative/API.

Steps and data: After authorization, submit one unique synthetic email and synthetic password; inspect safe response and visible error.

Expected / observed basis: No authenticated session or dashboard access. Capture exact HTTP status/body and UI error; their values are unverified.

Dependencies, uncertainties and blockers: Blocked pending approval of failed-attempt scope and error contract; potential audit/rate-limit side effects. Do not use a real user with a wrong password.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-11 — Home links

Priority: P2. Type: Navigation.

Steps and data: Independently activate Back to home and brand home link from fresh login visits.

Expected / observed basis: Both href values are /; Back to home already reached landing. Verify brand activation and landing heading.

Dependencies, uncertainties and blockers: No credentials required.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-12 — Responsive images and media

Priority: P2. Type: Responsive/UI.

Steps and data: Inspect 1440×900 and 390×844; check field/button reachability, overflow, image dimensions/loading and accessible text.

Expected / observed basis: No horizontal overflow at observed sizes; loaded logo uses contain. No video/audio/iframe observed.

Dependencies, uncertainties and blockers: Decorative empty-alt intent needs design confirmation; resized browser is not real-device certification.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-13 — Session persistence and access boundary

Priority: P1. Type: Authorization.

Steps and data: With separately approved authenticated scope, reload dashboard and inspect login revisit; compare with a fresh unauthenticated context.

Expected / observed basis: Document observed persistence and access control; exact session duration and redirect rules need confirmation.

Dependencies, uncertainties and blockers: Blocked pending session requirements and access-boundary approval. Never retain auth state or cookie values in evidence.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## CDB-LOGIN-14 — Network stability and failure recovery

Priority: P2. Type: API/recovery.

Steps and data: Capture fresh login-document/assets and console. After approval simulate browser-local failed login response without sending actual credentials; restore network.

Expected / observed basis: UI remains usable and exposes observed feedback. Label mocked output MOCKED; never claim backend success from it.

Dependencies, uncertainties and blockers: Error/retry text and loading/duplicate-submit behavior unverified. No lockout/load testing; no assumed business API status.

Evidence/API: register relevant response listeners before actions; retain sanitized method/path/status and allowed response fields only. For client validation, confirm no authentication request. Capture cleared-form screenshots where useful.

## Approval and reporting

Review the proposed expectations and blocked dependencies before scripting. This document is planning output, not an execution report. No case is claimed passed by runner execution. Preserve future actual results under projects/cdb/results/<run-id>/ and screenshots under projects/cdb/screen_shots/<run-id>/. Report executed, failed, skipped and blocked/not-run separately.
