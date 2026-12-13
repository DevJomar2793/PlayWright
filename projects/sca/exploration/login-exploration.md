# SCA login exploration

- Project: SCA
- Feature: login
- Exploration date: 2026-12-14 (Asia/Manila)
- Environment: https://www-test.scrapcatapp.com/
- Method: interactive Playwright MCP exploration; no automation suite executed.
- Status: public login exploration completed; authenticated scenarios blocked. User authorized advancing to Plan with these limitations.

## Page and controls

The homepage title is “Welcome to ScrapCATapp.com! - Homepage”. Login controls include Username, a masked Password field, a Log in submit button, Forgot Username/Password?, Sign up here!, and Contact Us. Marketing controls link to information about the application, its index, the company, and signup.

Both inputs lack native required attributes, explicit maximum lengths, and autocomplete values. Username has accessible name `Username`; Password incorrectly has accessible name `UserPasswordname`. No associated HTML labels were found. Absence of an explicit maximum length is an observation, not a confirmed defect.

| Element | Observed locator | Notes |
| --- | --- | --- |
| Username | `getByRole('textbox', { name: 'Username', exact: true })` | Input ID `hUser` |
| Password | `getByPlaceholder('Password', { exact: true })` | Input ID `hPw`; type password; accessible name needs correction |
| Submit | `getByRole('button', { name: /Log in/ })` | Accessible name includes an icon glyph |
| Recovery | `getByRole('link', { name: 'Forgot Username/Password?', exact: true })` | `/forgot_password`; duplicate nodes exist in DOM; scope to visible login area if necessary |
| Signup | `getByRole('link', { name: 'Sign up here!', exact: true })` | `/signup` |
| Contact | `getByRole('link', { name: 'Contact Us', exact: true })` | `/contact-us`; duplicate nodes exist in DOM |
| Invalid-user popup | `getByRole('dialog', { name: 'Incorrect User' })` | Contains signup link and OK button |
| Dismiss popup | `getByRole('dialog').getByRole('button', { name: 'OK', exact: true })` | Dismissal observed |

## Scenarios observed

Synthetic negative inputs were `qa.invalid@example.invalid`, `not-an-email`, `invalid-qa-password`, and three ASCII spaces. These are deliberately invalid test data, not supplied account credentials.

| Scenario | Actual result |
| --- | --- |
| Both fields empty | Inline “Username & Password Required!”; no sign-in request appeared in the network list |
| Username only | Inline “Password Required!”; zero fetch/XHR requests during interaction |
| Password only | Inline “Username Required!”; zero fetch/XHR requests during interaction |
| Synthetic invalid username and password | HTTP 200 with `LoginStatus: 404`; “Incorrect User” dialog: “This user does not exist.”; signup link and OK button shown |
| Unrecognized username format with invalid password | Same HTTP 200 / `LoginStatus: 404` incorrect-user result; do not assume usernames must be email addresses |
| Three spaces in both fields | HTTP 422; required-field errors returned by API, but no visible validation message or popup; reproduced twice |
| Recovery, signup, contact destinations | Each loaded with HTTP 200 at its expected path; no reset, registration, or contact form was submitted |

## API evidence

Observed sign-in request: `POST https://scaapi-docker-staging-rpnlb.scrapcatapp.com/api/web/signin`.

Invalid-user response: HTTP 200, `{"LoginStatus":404,"Result":"Incorrect User – This user does not exist."}`. HTTP status alone cannot distinguish login success from failure.

Whitespace response: HTTP 422, `{"username":["The username field is required."],"password":["The password field is required."]}`.

Response listeners were registered before submitting API-backed scenarios. Authentication headers, request payloads containing supplied credentials, cookies, and tokens were not captured in this document.

## Issues and observations

### LOGIN-OBS-01: whitespace errors are not displayed

- Steps: open homepage; enter three spaces in each login input; click Log in.
- Actual: sign-in API returns HTTP 422 with required-field errors; page remains at homepage without visible validation feedback or a popup.
- Proposed expected behavior, subject to QA approval: show actionable required-field feedback when whitespace-only values are rejected.
- Evidence: same API result observed twice; repeated interaction found zero dialogs and no text in inspected error containers.
- Suggested priority: P2. This is a reproducible UI/API discrepancy; exact required copy is not confirmed.

### LOGIN-OBS-02: incorrect password accessible name

- Steps: inspect the password input's accessibility properties.
- Actual: `aria-label="UserPasswordname"`, while placeholder is Password and input type is password.
- Expected: a meaningful password accessible name.
- Evidence: both accessibility snapshot and DOM inspection confirm the incorrect name.
- Suggested priority: P2.

HTTP 200 on invalid login is an observed API convention, not independently classified as a defect. Usernames need not be emails based solely on the observed UI.

## Limitations

`SCA_USERNAME` and `SCA_PASSWORD` were configured when checked without displaying values. `SCA_BASE_URL` was empty; the user-supplied URL was used only for this exploration. The MCP snippet runtime could not read the local `.env`: CommonJS `require` was unavailable and dynamic import was unsupported. No credential values were copied into browser tool arguments.

Successful login and configured-user/incorrect-password scenarios were not performed. Successful response schema, authenticated route, session behavior, and wrong-password response remain unknown. Account lockout, rate limiting, recovery submissions, and database checks were not explored. No standalone screenshots or traces were saved for this document; evidence above is transcribed from actual MCP observations.
