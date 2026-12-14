# SCA login test plan

- Environment: `https://www-test.scrapcatapp.com/`
- Evidence: [login exploration](../exploration/login-exploration.md#staging-exploration-results)
- Status: plan approved. Cases 13–15 remain blocked after the credential recheck returned HTTP 200 with business status 404. Scripts for cases 01–12 and 16 await execution approval.

## Scope and setup

Cover the homepage login form, required-field feedback, rejected sign-in, popup dismissal, Enter submission, and navigation to related public pages. Use a fresh signed-out context for each case, the authorized `SCA_BASE_URL` from dotenv, and the shared 60-second UI timeout. Run approved desktop coverage through the configured Chromium, Chrome, Edge, Firefox, and WebKit projects. The latest exploration used Chromium.

Use `SCA_USERNAME` and `SCA_PASSWORD` from the repository-root `.env` as the expected valid SCA staging credentials. Read them at runtime without logging or exposing their values. Use `qa.invalid@example.invalid`, `not-an-email`, and `invalid-qa-password` only as synthetic negative data. For the recognized-user wrong-password case, pair `SCA_USERNAME` with a synthetic password that differs from `SCA_PASSWORD`. The plan covers navigation to recovery, signup, and contact forms. Submission and delivery belong in their own plans.

## Proposed cases

P1 covers core authentication and required validation. P2 covers supporting navigation, accessibility, and regression checks. Readiness reflects exploration evidence.

| ID | Priority | Steps | Expected result | Readiness |
| --- | --- | --- | --- | --- |
| SCA-LOGIN-01 | P1 | Open the homepage and inspect Username, Password, and Log in. | Both fields are editable, Password masks typed input, and Log in is visible and enabled. | Observed |
| SCA-LOGIN-02 | P1 | Clear both fields and click Log in. | Exact “Username & Password Required!” appears below Password. No dialog or sign-in POST through feedback. Stay signed out at `/`. | Observed |
| SCA-LOGIN-03 | P1 | Fill Username with synthetic data, leave Password empty, and click Log in. | Exact “Password Required!” below Password. No dialog or sign-in POST through feedback. Stay at `/`. | Observed |
| SCA-LOGIN-04 | P1 | Leave Username empty, fill Password with synthetic data, and click Log in. | Exact “Username Required!” below Password. No dialog or sign-in POST through feedback. Stay at `/`. | Observed |
| SCA-LOGIN-05 | P1 | Submit `qa.invalid@example.invalid` and `invalid-qa-password`. | `POST /api/web/signin` returns HTTP 200 with `LoginStatus: 404` and `Result` of “Incorrect User – This user does not exist.” The “Incorrect User” dialog shows “This user does not exist.” and the page stays at `/`. | Observed |
| SCA-LOGIN-06 | P2 | Trigger the incorrect-user dialog. Inspect its signup link and click OK. | “Sign up here” targets `/signup`. The dialog finishes closing and the homepage login controls are usable. | Observed |
| SCA-LOGIN-07 | P2 | Submit `not-an-email` with the synthetic password. | Sign-in is rejected with the same HTTP 200 / business 404 and incorrect-user feedback as case 05. | Prior exploration |
| SCA-LOGIN-08 | P1 | Submit three ASCII spaces in both fields. | Remain signed out and receive actionable required-field feedback. If the form sends the request, verify HTTP 422 and the required-field error for each input. | Known UI failure. The API rejects the values and the page shows no message. |
| SCA-LOGIN-09 | P2 | Click the visible “Forgot Username/Password?” link. | `/forgot_password` returns HTTP 200 and displays its email input. | Observed |
| SCA-LOGIN-10 | P2 | Click the homepage “Sign up here!” link. | `/signup` returns HTTP 200 and displays the registration entry fields. | Observed |
| SCA-LOGIN-11 | P2 | Click the visible “Contact Us” link. | `/contact-us` returns HTTP 200 and displays the contact form. | Observed |
| SCA-LOGIN-12 | P2 | Inspect the Password input's accessible name. | The accessible name is “Password”. | Known failure. The current name is `UserPasswordname`. |
| SCA-LOGIN-13 | P1 | Submit `SCA_USERNAME` and `SCA_PASSWORD` from `.env`. | A successful API response establishes an authenticated session and the browser reaches the verified signed-in destination. | Recheck required. The earlier exploration returned business 404. |
| SCA-LOGIN-14 | P1 | Submit `SCA_USERNAME` with one deliberately incorrect password that differs from `SCA_PASSWORD`. | The API rejects the password, the UI displays the verified wrong-password feedback, and the session remains signed out. | Requires confirmation that staging recognizes `SCA_USERNAME`. |
| SCA-LOGIN-15 | P1 | Sign in with `SCA_USERNAME` and `SCA_PASSWORD`, then use the observed logout control. | The browser returns to a signed-out state. Revisiting a confirmed authenticated route does not restore the session. | Requires a successful sign-in with the `.env` credentials. |
| SCA-LOGIN-16 | P1 | Clear both fields, focus Password, and press Enter. | Exact “Username & Password Required!” below Password. No sign-in POST through feedback and the page stays at `/`. | Feedback and zero POSTs observed |

## Implementation and evidence

- Locate Username with `getByRole('textbox', { name: 'Username', exact: true })`, Password with its exact `Password` placeholder, and submit with `getByRole('button', { name: /Log in/ })`. Confirm readiness of the observed click binding before submitting. Use `#logRes` for exact text and compare its rendered bounds to the Password field after feedback appears.
- Observe `POST /api/web/signin` before interacting. For missing fields and Enter, the observation window ends when expected feedback is visible. For rejection, assert HTTP and business status separately. In the whitespace case, retain the visible-feedback expectation and check the API errors if submitted. Capture enough evidence to diagnose a failure without including credentials or raw payloads.
- Scope popup actions to `getByRole('dialog', { name: 'Incorrect User' })` and wait for it to become hidden after OK. For public links, verify both the final URL and the main document response.
- Before scripting cases 13–15, recheck sign-in using `SCA_USERNAME` and `SCA_PASSWORD`. Record the success response, destination, wrong-password message, and logout behavior when observed. If staging still rejects the configured account or either variable is missing, report the dependent cases as blocked and record the reason without exposing credential values. Explore successful submission via Enter once sign-in works.
- Use the [existing whitespace screenshot](../screen_shots/login-whitespace-1797233320270.png) as reference. Track the 768 px overflow in the separate [landing plan](landing-test-plan.md).

After QA approves the plan, place the executable spec in `tests/sca/login/` and register the direct `test:sca-login` command in `package.json`. Verify scoped discovery and save the script review before requesting execution approval. Keep results in `projects/sca/results/<run-id>/` and screenshots in `projects/sca/screen_shots/<run-id>/`.
