Act as a Junior QA Engineer.

Use Playwright MCP to thoroughly explore the entire login process before creating any automation scripts. Follow the existing instructions in `AGENTS.md`.

**Explore and validate the following:**

- **Texts** — Check all labels, placeholders, instructions, validation messages, and error messages.
- **Buttons** — Verify visibility, clickability, enabled and disabled states, and functionality.
- **Input Boxes** — Check username and password fields, typing behavior, password masking, required-field validation, and whitespace handling.
- **Links** — Verify Forgot Username/Password, Sign Up, and Contact Us links.
- **UI Layout** — Check alignment, spacing, overlapping elements, and the position of validation messages.
- **Popups** — Verify popup content, visibility, close functionality, and when each popup should appear.

**Explore the following login scenarios:**

1. Empty username and password.
2. Valid username with empty password.
3. Empty username with password.
4. Incorrect username and password.
5. Correct username with incorrect password.
6. Incorrect username with password.
7. Whitespace-only inputs.
8. Correct username and password using authorized test credentials.
9. Login using the Enter key.
10. Successful login redirection and logout.

**API Response Validation:**

- Identify the API endpoint and HTTP method used during login.
- Monitor the request payload, response status code, and response body.
- Verify that the API response matches the displayed feedback or popup.
- Check whether unnecessary API requests are triggered when required fields are empty.
- Verify successful and unsuccessful authentication responses.
- Do not expose passwords, authentication tokens, or sensitive information in reports.

**Exploration requirements:**

- Verify the actual application behavior for every scenario.
- Identify reliable Playwright locators.
- Record the exact validation messages displayed below the password input.
- Identify potential bugs, inconsistent behavior, and timing issues.
- Capture screenshots as supporting evidence.
- Distinguish actual application defects from observations requiring confirmation.

**Exploration report:**

Include the test case ID, scenario, test steps, expected result, actual result, API response, recommended locator, and status.

**File organization:**

- Exploration reports: `projects/sca/exploration/`
- Test plans: `projects/sca/plan/`
- Screenshots: `projects/sca/screen_shots/`
- Test results: `projects/sca/results/`
- Future automation scripts: `tests/sca/login/`

Do not create or modify automation scripts or application source code yet. Complete the exploration and wait for my approval before proceeding with automation.

## Staging exploration results

December 14, 2026. Public cases were explored with Playwright MCP in desktop Chromium at `https://www-test.scrapcatapp.com/`. The configured staging credentials were checked in a separate local Chromium session that read `.env` directly. Credential values and raw request payloads were excluded from evidence. The [landing exploration](landing-exploration.md#reviewed-exploration-results) confirms that the same form appears on the public homepage and records the 768 px layout overflow separately.

| ID | Scenario and steps | Expected | Observed UI and API | Locator | Status |
| --- | --- | --- | --- | --- | --- |
| LOGIN-EX-01 | Leave both inputs empty and click Log in | Combined required feedback | Exact “Username & Password Required!” below Password. No popup or sign-in POST observed through feedback. Stayed at `/`. | Log in button and `#logRes` | Passed |
| LOGIN-EX-02 | Enter the configured username and leave Password empty | Password required before authentication | “Password Required!” and zero sign-in POSTs in the account check. The same message was measured below Password using a synthetic username in MCP. | Username, Password, and `#logRes` | Passed |
| LOGIN-EX-03 | Enter a synthetic password and leave Username empty | Username required before authentication | Exact “Username Required!” below Password. No popup or sign-in POST observed through feedback. Stayed at `/`. | Password and `#logRes` | Passed |
| LOGIN-EX-04 | Submit an unknown synthetic username and wrong password | Reject and show unknown-user feedback | HTTP 200, `LoginStatus: 404`, and “Incorrect User – This user does not exist.” Dialog contained “This user does not exist.”, “Sign up here”, and OK. OK dismissed it. Stayed at `/`. | Dialog named Incorrect User and its OK button | Passed |
| LOGIN-EX-05 | Submit the configured username with a deliberately wrong password | Reject the password for a recognized account | HTTP 200 and `LoginStatus: 404` with an Incorrect User dialog. Staging did not recognize the account, so the recognized-user wrong-password branch remains unverified. | Sign-in response and dialog | Blocked |
| LOGIN-EX-06 | Submit the unknown username with a populated password | Reject unknown account | Same input combination and observed rejection as LOGIN-EX-04. | Same as LOGIN-EX-04 | Covered by LOGIN-EX-04 |
| LOGIN-EX-07 | Submit three ASCII spaces in both inputs | Show actionable required-field feedback | HTTP 422 with “The username field is required.” and “The password field is required.” No inline message or popup was visible after the response. Stayed at `/`. | `#logRes`, dialog, and sign-in response | Failed |
| LOGIN-EX-08 | Submit the configured credentials | Successful sign-in | HTTP 200 and `LoginStatus: 404` with an Incorrect User dialog. The supplied account could not establish a session. | Sign-in response and authenticated UI after account validation | Blocked |
| LOGIN-EX-09 | Press Enter in Password with both fields empty | Same required validation as clicking Log in | “Username & Password Required!” appeared. Zero sign-in POSTs observed. | Password input `.press('Enter')` and `#logRes` | Passed |
| LOGIN-EX-10 | Observe successful redirect and then logout | Reach authenticated UI, then return to a signed-out state | Staging rejected the account before an authenticated session was created. | Identify after successful login | Blocked |
| LOGIN-EX-11 | Click recovery, secondary signup, and Contact Us on desktop | Reach their public entry pages | `/forgot_password`, `/signup`, and `/contact-us` each returned HTTP 200. | Exact link names filtered to visible elements | Passed |

## Locators and findings

- Username is `getByRole('textbox', { name: 'Username', exact: true })`, Password is `getByPlaceholder('Password', { exact: true })`, and submit is `getByRole('button', { name: /Log in/ })`. The button was visible and enabled. The Password field masks input, but its accessible name remains `UserPasswordname`.
- Use `#logRes` for exact inline text and compare its rendered position with Password. Use `getByRole('dialog', { name: 'Incorrect User' })` for the rejection popup. Scope OK and the signup link to the dialog. Wait for it to become hidden after clicking OK.
- Register listeners for `POST /api/web/signin` before submission. For missing fields and Enter, the zero-request observation ends when feedback becomes visible. HTTP 200 with `LoginStatus: 404` is a rejected login. The separate HTTP 422 response for whitespace provides validation details that the UI did not display. [Masked screenshot of whitespace rejection](../screen_shots/login-whitespace-1797233320270.png).
- The login handler initializes after the form is visible. MCP waited for the observed click binding before interaction. The existing landing exploration records the same timing dependency and the responsive overflow. Successful Enter submission, successful redirect, and logout need a recognized staging account.

QA approval is required before moving from exploration to automation.

## Credential recheck after plan approval

A fresh local Chromium session submitted `SCA_USERNAME` and `SCA_PASSWORD` from `.env` on authorized SCA staging. The sign-in response was HTTP 200 with business status `404` and `Incorrect User`. Staging still did not recognize the configured credentials. Successful login, wrong-password feedback for a recognized user, and logout remain blocked. The recheck output contained only status indicators.
