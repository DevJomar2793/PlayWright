# CDB login test plan

- **Environment:** `CDB_BASE_URL` (`https://cdb.dev.ckt.ph/` during exploration)
- **Basis:** [Playwright MCP login exploration, December 16, 2026](../exploration/login-exploration.md)
- **Status:** QA Engineer approved this plan in the conversation on December 16, 2026. Script review and execution approval remain separate workflow steps.

## Scope, data, and dependencies

Cover the desktop `/login` page, authentication, browser validation, API-to-UI feedback, password visibility, links, and unauthenticated route protection. Start every case in a fresh browser context with no stored session. Use `CDB_BASE_URL`, `CDB_USERNAME`, and `CDB_PASSWORD` from `.env`; never include their values in logs, reports, screenshots, traces, or committed files. Use a synthetic nonexistent email and synthetic incorrect password for negative cases. Avoid repeated failed attempts with the configured real account beyond the approved cases.

The exploration was performed in Chromium at 1440 × 900. The eventual desktop script should run on the configured Chromium, Chrome, Edge, Firefox, and WebKit projects; browser differences must be investigated and documented. Mobile responsive testing and account lockout thresholds are outside this plan. No database validation is required for this login feature. Use the observed API and UI contracts below; mark environment-dependent cases Blocked when required `.env` variables or browsers are unavailable.

## Test cases

### CDB-LOGIN-01 — Login page content and controls

**Priority:** P1

**Test steps and data:** Open `/login` in a fresh desktop context. Check document title, Welcome back heading, supporting text, logo, Email address and Password fields, Show password control, Log in button, and Back to home link. Inventory checkbox, recovery link, dropdown, and embedded media presence.

**Expected result:** Document responds HTTP 200 with title `Log in · SCA Contact Database`; observed fields and controls are visible. The logo resource loads with positive natural dimensions and the enclosing link is named “SCA Contact Database”. No Remember Me checkbox, Forgot Password link, dropdown, or embedded media appears in the observed design.

**Readiness:** Observed in Chromium. Treat changed page content as a product change for review, not an automatic locator workaround.

### CDB-LOGIN-02 — Password visibility

**Priority:** P2

**Test steps and data:** With the page open, check Password input type, click Show password, then click Hide password. Use synthetic text if checking visible characters.

**Expected result:** Input type changes `password → text → password`; the control's accessible name changes Show password → Hide password → Show password. No login POST occurs.

**Readiness:** Observed.

### CDB-LOGIN-03 — Valid login

**Priority:** P1

**Test steps and data:** Enter `CDB_USERNAME` and `CDB_PASSWORD`, attach the response listener before submission, then click Log in.

**Expected result:** Exactly one `POST /api/session/login` sends JSON string fields `email` and `password`; HTTP 200 response contains `active: true` and a `profile` object. Browser navigates to `/dashboard` and an authenticated session is established. Never print or attach the payload values, profile values, or cookie contents.

**Readiness:** Observed in Chromium with configured staging credentials.

### CDB-LOGIN-04 — Incorrect password

**Priority:** P1

**Test steps and data:** Enter `CDB_USERNAME` with one synthetic incorrect password and submit from a fresh context. Check the login response, alert, and direct access to `/dashboard` afterward.

**Expected result:** One login POST returns HTTP 401 and JSON `detail: "Incorrect email or password."`; the visible alert matches that text. URL remains `/login`, no authenticated session is established, and `/dashboard` redirects to `/login`.

**Readiness:** Observed. Limit this configured-account failure to one attempt per execution unless investigation requires more.

### CDB-LOGIN-05 — Incorrect email

**Priority:** P1

**Test steps and data:** Enter a synthetic nonexistent email and `CDB_PASSWORD`; submit from a fresh context. Check the API, alert, and route guard.

**Expected result:** One login POST returns HTTP 401 with the same `detail` as CDB-LOGIN-04; the alert matches; user stays on `/login` and `/dashboard` remains guarded.

**Readiness:** Observed.

### CDB-LOGIN-06 — Both credentials incorrect

**Priority:** P2

**Test steps and data:** Enter a synthetic nonexistent email and synthetic incorrect password; submit from a fresh context. Check the API, alert, and route guard.

**Expected result:** One login POST returns HTTP 401 with the same `detail`; the alert matches; user stays unauthenticated and `/dashboard` redirects to `/login`.

**Readiness:** Observed.

### CDB-LOGIN-07 — Email required

**Priority:** P1

**Test steps and data:** Leave Email address empty, fill Password from `CDB_PASSWORD`, and submit.

**Expected result:** Email receives focus and native `validationMessage` is `Please fill out this field.`; no login POST, authentication alert, or authenticated session occurs.

**Readiness:** Observed in Chromium. Browser-native validation wording may differ across browser engines; validate semantic `valueMissing` and focus across browsers, and document any wording differences rather than weakening the required-field check.

### CDB-LOGIN-08 — Password required

**Priority:** P1

**Test steps and data:** Fill Email address from `CDB_USERNAME`, leave Password empty, and submit.

**Expected result:** Password receives focus and native required-field validation appears; no login POST, authentication alert, or authenticated session occurs.

**Readiness:** Observed in Chromium; handle browser-native wording as in CDB-LOGIN-07.

### CDB-LOGIN-09 — Both fields required

**Priority:** P1

**Test steps and data:** Leave both fields empty and submit.

**Expected result:** Email receives focus first; both controls are invalid with `valueMissing`; native required-field validation appears; no login POST, authentication alert, or authenticated session occurs.

**Readiness:** Observed in Chromium; handle browser-native wording as in CDB-LOGIN-07.

### CDB-LOGIN-10 — Whitespace-only fields

**Priority:** P2

**Test steps and data:** Enter only spaces in both fields and submit.

**Expected result:** Email input normalizes to empty and becomes invalid with `valueMissing`; Password retains its spaces; Email receives focus. Native validation blocks the login POST and no session is created.

**Readiness:** Observed in Chromium. Confirm this behavior in other browser projects before applying an exact normalized-value assertion there.

### CDB-LOGIN-11 — Home links while signed out

**Priority:** P2

**Test steps and data:** In separate signed-out contexts, inspect and activate the logo link and Back to home link.

**Expected result:** Both links target `/`. Activating either link opens the public homepage `/`, shows “Good connections. Great follow-ups.” and the public Log in link, and does not enter the authenticated Dashboard. Wait for the homepage content before checking the final route.

**Readiness:** Both final link outcomes observed in separate signed-out sessions; the earlier immediate `/login` observation was captured before navigation settled.

### CDB-LOGIN-12 — Desktop layout and diagnostics

**Priority:** P2

**Test steps and data:** Open `/login` at 1440 × 900; inspect visible controls, form bounds, document width, logo loading, page errors, and failed resource requests. Observe one rejected login response separately from resource failures.

**Expected result:** No horizontal overflow or clipped form; required image loads; no uncaught JavaScript error or unexplained persistent resource failure. The expected HTTP 401 for a rejected login is reported as an authentication response, not a network defect.

**Readiness:** Observed in Chromium; later browser projects need their own execution evidence.

### CDB-LOGIN-13 — Credential exposure with JavaScript disabled

**Priority:** P1

**Test steps and data:** Open `/login` in a fresh context with JavaScript disabled. Fill both fields with synthetic, nonsecret values only. Submit and inspect only the resulting URL's query-key names and whether a `password` parameter exists. Never log the full URL or values.

**Expected result:** Credentials must not appear in a URL query string. A submission mechanism that does not expose password data should be used or submission should be blocked. The exploration found a current defect: the form has no explicit `method`, and submission adds both `email` and `password` query parameters to `/login`.

**Readiness:** Confirmed defect. This case is expected to fail until the application is fixed; do not skip it or change the expected result merely to pass.

## Implementation and review notes for the later Script phase

- Use `getByLabel('Email address', { exact: true })` and `getByLabel('Password', { exact: true })`. The broad Password label also matches the visibility button. Use role/name locators for buttons, links, and the authentication alert.
- Use Playwright's built-in page and context fixtures, web-first assertions, and centrally configured UI timeouts. Register request/response listeners before clicking Log in. Assert request count and status without logging credentials or tokens.
- Isolate each case with a fresh browser context; do not reuse an authenticated state between cases. For rejected attempts, verify the route guard after the alert is observed. Distinguish navigation-induced request aborts from page failures.
- The security case must use only synthetic data. Browser-native validation text is environment-specific; preserve the required-field behavior and record exact text only where it was verified.
- Keep screenshots, traces, videos, and reports free of actual credentials and authentication artifacts. Stop after script review for the separate execution approval required by `AGENTS.md`.

## Approval checkpoint

The approved cases are implemented in `tests/cdb/login/login.spec.ts`, with one `test:cdb-login` npm command. Script review is recorded under `projects/cdb/results/`; execution still requires the separate approval specified in `AGENTS.md`.
