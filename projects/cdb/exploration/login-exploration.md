# CDB login exploration — 2026-12-16

## Scope and method

Explored `https://cdb.dev.ckt.ph/login` with Playwright MCP in Chromium at a 1440 × 900 desktop viewport. Each login scenario used a new, unauthenticated browser context. Configured CDB credentials came from the repository `.env`; invalid values were synthetic. Request payloads, response structures, cookies, and screenshots were inspected without recording credential or token values. This is exploration only; no automation test was executed or changed. Mobile responsiveness was excluded as requested.

## Page and locator inventory

The page returned HTTP 200 with title **Log in · SCA Contact Database**. It displays the “About your workspace” area, “Welcome back.” heading, workspace description, email and password fields, a password visibility control, and a Log in button. One 59 × 59 logo image loaded. Its `alt` text is empty, but its surrounding home link has the accessible name “SCA Contact Database”. At 1440 px, measured document width equaled viewport width; no horizontal overflow or form clipping was found. [Desktop screenshot](../screen_shots/login-exploration-20261216/login-desktop.png).

| Element | Verified behavior / attributes | Recommended locator |
| --- | --- | --- |
| Email address | Visible, editable, required `type=email`; placeholder `you@example.com`; `autocomplete=username` | `getByLabel('Email address', { exact: true })` |
| Password | Visible, editable, required `type=password`; placeholder `Enter your password`; `autocomplete=current-password` | `getByLabel('Password', { exact: true })` |
| Show / Hide password | Button changes input type `password → text → password` and its accessible name from “Show password” to “Hide password” and back | `getByRole('button', { name: 'Show password' })`; then `getByRole('button', { name: 'Hide password' })` |
| Log in | Visible form submit button | `getByRole('button', { name: 'Log in', exact: true })` |
| Logo and Back to home links | Both point to `/`. After navigation settles, each opens the public homepage `/` with the “Good connections. Great follow-ups.” heading | `getByRole('link', { name: 'SCA Contact Database home', exact: true })`; `getByRole('link', { name: 'Back to home', exact: true })` |
| Authentication error | Alert displays the backend `detail` text | `getByRole('alert')` |

`getByLabel('Password')` without `{ exact: true }` also matches the Show password control, causing a strict-locator ambiguity. The exact label resolves this automation-locator issue. There is no Remember Me checkbox, Forgot Password link, select/dropdown, video, iframe, or other embedded media on this page.

## Login scenarios

All negative scenarios remained on `/login`. Directly opening `/dashboard` after each unsuccessful attempt returned the browser to `/login`; no authenticated session cookie was established. Browser-native validation cases sent no login POST. The response details below are sanitized.

| ID | Component / test steps | Expected result based on observed behavior | Actual result and API evidence | Locator | Status |
| --- | --- | --- | --- | --- | --- |
| CDB-LOGIN-EXP-01 | Enter configured email and password; submit | Authenticate and open Dashboard | One `POST /api/session/login`; HTTP 200; JSON `active: true` and `profile` object; one session cookie established; redirected to `/dashboard` | Exact email and password labels; Log in button; URL `/dashboard` | Passed |
| CDB-LOGIN-EXP-02 | Enter configured email and synthetic incorrect password; submit | Reject credentials and remain unauthenticated | One login POST; HTTP 401; `detail: "Incorrect email or password."`; same visible alert; no session cookie; `/dashboard` guarded | Exact field labels; `getByRole('alert')` | Passed |
| CDB-LOGIN-EXP-03 | Enter synthetic nonexistent email and configured password; submit | Reject credentials and remain unauthenticated | One login POST; HTTP 401; same response and alert as EXP-02; no session cookie; `/dashboard` guarded | Exact field labels; alert | Passed |
| CDB-LOGIN-EXP-04 | Enter synthetic nonexistent email and synthetic incorrect password; submit | Reject credentials and remain unauthenticated | HTTP 401 with same response and alert; no session cookie; `/dashboard` guarded. One additional attempt with the same synthetic account was made to capture the error screenshot | Exact field labels; alert | Passed |
| CDB-LOGIN-EXP-05 | Leave email empty, enter configured password, submit | Native email-required validation; no API call | Email reports “Please fill out this field.” and receives focus; zero login POSTs; no alert or session | `getByLabel('Email address', { exact: true })` and its native `validationMessage` | Passed |
| CDB-LOGIN-EXP-06 | Enter configured email, leave password empty, submit | Native password-required validation; no API call | Password reports “Please fill out this field.” and receives focus; zero login POSTs; no alert or session | Exact password label and its native `validationMessage` | Passed |
| CDB-LOGIN-EXP-07 | Leave both fields empty and submit | Native required-field validation; no API call | Email receives focus first; both fields report “Please fill out this field.”; zero login POSTs; no alert or session | Exact field labels and native `validationMessage` | Passed |
| CDB-LOGIN-EXP-08 | Enter whitespace only in both fields; submit | Treat the email as empty and block submission | The email input normalized spaces to an empty value and reported “Please fill out this field.”; password retained spaces; email received focus; zero login POSTs; no alert or session | Exact field labels and native `validationMessage` | Passed |

[Incorrect-credentials alert screenshot](../screen_shots/login-exploration-20261216/invalid-credentials-error.png) uses synthetic invalid credentials only.

## API and session findings

- Login endpoint: `POST /api/session/login`, `Content-Type: application/json`. The request body is a JSON object with string keys `email` and `password`; values are intentionally omitted.
- Success: HTTP 200 JSON with top-level `active` and `profile`; `active` was `true`. The profile object contained `id`, `name`, `email`, `role`, and `created_at` keys. Profile values and cookie contents were not recorded. The UI navigated to `/dashboard`.
- Incorrect credentials: HTTP 401 JSON with `detail: "Incorrect email or password."`. The UI alert matched that detail and stayed on `/login`. The browser console logged the 401 resource error, which corresponds to the expected rejected request.
- Empty and whitespace-email submissions: browser constraint validation prevented the POST. No authentication alert appeared.
- No JavaScript page exceptions were captured in the explored scenarios. Some prefetched requests were aborted when the explorer immediately navigated to `/dashboard` to check access; those navigation-induced aborts are not evidence of a persistent application resource failure.

## Confirmed issue and observations

**Security defect — credentials can enter the URL when JavaScript is unavailable.** In a fresh Chromium context with JavaScript disabled, the form had no explicit `method` attribute. Submitting synthetic, nonsecret values navigated to `/login` with both `email` and `password` query parameters. The password value is deliberately not documented. Expected behavior is that credential fields never enter a URL; the form should use a safe submission method or prevent this fallback. The normal JavaScript-enabled login uses the JSON POST above. This defect is independent of the normal login results.

**Locator observation.** The broad Password label is ambiguous because it matches the visibility button. Use the exact label in future tests. This is an automation issue, not an application failure.

**Accessibility observation.** The visible logo image has empty alternative text. Its enclosing link remains named, so a separate accessibility requirement would be needed before classifying the image itself as a defect.

**Navigation timing correction.** An immediate URL read after clicking a home link can still show `/login`. A later dedicated MCP check waited for the public homepage heading and confirmed that both links settle on `/`. Authenticate-only navigation through these links was outside this login-page scope.

**Coverage limits.** Only Chromium desktop was explored. No lockout or rate-limit thresholds were probed to avoid repeated failed attempts with a real account. No mobile responsive checks were performed.

## Recommended cases for a later approved plan

Cover successful login and guarded Dashboard access, each incorrect-credential combination and its exact API/UI error mapping, the three required-field combinations, whitespace handling, password visibility toggle, and unauthenticated home navigation. Include a separate security regression case for non-JavaScript credential submission if that behavior is in the agreed test scope. Define expected results from the observations above before scripting.
