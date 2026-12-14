# SCA login test plan

- Environment: SCA staging, `https://www-test.scrapcatapp.com/`
- Basis: [December 14, 2026 login re-exploration](../exploration/login-exploration.md#re-exploration-results)
- Status: QA approved this revision in the conversation. Cases 01–12 are authorized for script updates. Cases 13–15 remain blocked. Updated scripts require execution approval after review.

## Scope and setup

Cover the public login form, validation, sign-in response, incorrect-user popup, and entry to related public pages. Preserve existing case IDs and signed-out regression coverage. Plan for Chromium, Chrome, Edge, Firefox, and WebKit through the existing SCA browser projects. Account-dependent sign-in and logout scenarios are included as blocked coverage.

Start each case in a fresh context at the authorized `SCA_BASE_URL`, loaded through the existing dotenv configuration. Use synthetic invalid inputs `qa.invalid@example.invalid`, `not-an-email`, and `invalid-qa-password` where specified. Use `SCA_USERNAME` and `SCA_PASSWORD` only for authorized test-account checks after the staging account is recognized. No database checks or destination form submissions are in scope.

## Cases

P1 covers core sign-in and validation. P2 covers supporting navigation and regression checks.

| ID | Priority | Steps and data | Expected result | Readiness |
| --- | --- | --- | --- | --- |
| SCA-LOGIN-01 | P1 | Open the homepage. Inspect Username, Password, Log in, and the related links. | Login controls are visible and usable. Password input is masked. | Observed |
| SCA-LOGIN-02 | P1 | Verify both fields are empty and click Log in. | Exact “Username & Password Required!” appears below Password. No popup or sign-in POST through the completion of inline validation. Remain signed out at `/`. | Observed |
| SCA-LOGIN-03 | P1 | Enter the synthetic username and leave Password empty. Click Log in. | Exact “Password Required!” appears below Password. No popup or sign-in POST through inline validation. Remain signed out at `/`. | Observed |
| SCA-LOGIN-04 | P1 | Leave Username empty and enter the synthetic password. Click Log in. | Exact “Username Required!” appears below Password. No popup or sign-in POST through inline validation. Remain signed out at `/`. | Observed |
| SCA-LOGIN-05 | P1 | Enter the synthetic unknown username and password. Click Log in. | Sign-in returns HTTP 200, `LoginStatus: 404`, and `Result: Incorrect User – This user does not exist.` The “Incorrect User” dialog shows “This user does not exist.” Stay at `/`. | Observed |
| SCA-LOGIN-06 | P2 | Trigger the incorrect-user dialog. Inspect its signup link and click OK. | “Sign up here” targets `/signup`. OK closes the dialog after its transition and the login controls are usable again. | Observed |
| SCA-LOGIN-07 | P2 | Enter `not-an-email` and the synthetic password. Click Log in. | The same HTTP 200 / business 404 result and incorrect-user dialog as case 05 occur. | Retained from previous exploration |
| SCA-LOGIN-08 | P2 | Enter three ASCII spaces in each input. Click Log in. | Show actionable required-field feedback and remain signed out. If submitted, the current API rejection is HTTP 422 with “The username field is required.” and “The password field is required.” | Known UI issue: the API rejects the values but the page provides no feedback |
| SCA-LOGIN-09 | P2 | Click the visible “Forgot Username/Password?” link. | `/forgot_password` loads with HTTP 200 and displays the email field. | Navigation observed |
| SCA-LOGIN-10 | P2 | Click “Sign up here!” on the homepage. | `/signup` loads with HTTP 200 and displays the registration entry fields. | Navigation observed |
| SCA-LOGIN-11 | P2 | Click the visible “Contact Us” link. | `/contact-us` loads with HTTP 200 and displays the contact form. | Retained from previous coverage |
| SCA-LOGIN-12 | P2 | Inspect the password input through its accessible name. | Accessible name is “Password”. | Known issue: current name is `UserPasswordname` |
| SCA-LOGIN-13 | P1 | Sign in with recognized staging credentials. | Confirm a successful sign-in response and a signed-in UI. Establish the exact status and destination after the account is unblocked. | Blocked: configured account returned business 404 |
| SCA-LOGIN-14 | P1 | Submit the recognized staging username with a deliberately incorrect password in a fresh context. | Confirm that the recognized user's incorrect password is rejected, feedback is visible, and the session stays signed out. Establish exact API and message assertions through exploration. | Blocked: the configured username was reported as unknown |
| SCA-LOGIN-15 | P1 | Sign in through the confirmed success flow in a fresh context. Activate the observed logout control. | Confirm the signed-out UI and that an observed authenticated page no longer opens as signed in after logout. Establish exact control, route, and responses after successful staging sign-in is available. | Blocked: no authenticated session available |

## Automation and evidence

- Reuse the existing TypeScript spec and scoped `test:sca-login` command. Use the observed semantic locators for controls, `#logRes` for inline feedback, and the role and name for the “Incorrect User” dialog. For cases 02–04, compare the feedback and Password rectangles after the exact message is visible. For case 06, wait for the dialog to be hidden.
- Attach request observation before submission. Track application-generated `POST /api/web/signin` through visible validation for missing-field cases. Assert HTTP status, business status, and public messages separately for API-backed cases. Record timeouts with available evidence. Keep the expected whitespace feedback and accessible name assertions so regressions remain visible.
- Cases 13–15 require a recognized staging account and a brief follow-up exploration before implementation. Record their verified success, rejection, and logout behavior, then present the revised expectations for approval. Keep credentials, payloads with credentials, and session data out of reports and artifacts.
- After QA approves this revision, update the approved cases and save the script review for separate execution approval. Check scoped discovery with `npm run test:sca-login -- --list --reporter=line`. Use the existing run-specific SCA results and HTML report locations and distinguish failures from blocked coverage.
