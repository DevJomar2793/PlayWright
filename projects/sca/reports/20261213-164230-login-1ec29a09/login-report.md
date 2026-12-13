# SCA login QA report

- Project / feature: SCA / login
- Environment: https://www-test.scrapcatapp.com/
- Run: `20261213-164230-login-1ec29a09`
- Started: 2026-12-13 16:42:30 UTC / 2026-12-14 00:42:30 Asia/Manila
- Duration: 72.2 seconds
- Browser: Chromium headless; one worker; no retries
- Approval: QA Engineer approved both the test plan and scripts in this conversation.

## Summary

The approved 12-case suite executed: **7 passed, 5 failed, 0 skipped**. Two additional planned authenticated cases remain blocked and were not part of the runner's 12 tests. Two failures reproduce known UI defects; three need further investigation. The suite is not passing.

Coverage included login controls, password masking, missing-field validation, invalid-user API/UI feedback, popup dismissal, whitespace validation, recovery/signup/contact navigation, and the password accessible name. No recovery, registration, contact, or marketplace form was submitted.

The earlier sandbox attempt failed before reaching the application. Its [environment report](../20261213-164135-login-91370670/login-report.md) is separate from these results.

## Per-case results

| Case | Outcome | Evidence / interpretation |
| --- | --- | --- |
| 01: controls and masking | Passed | Controls visible/enabled; password input type verified |
| 02: both fields empty | Passed | Combined required-field message; no sign-in request through inline validation |
| 03: username only | Failed | Expected Password Required! message not visible; later targeted rerun passed |
| 04: password only | Failed | Expected Username Required! message not visible; failed again in targeted rerun |
| 05: invalid username/password | Failed | Sign-in response wait timed out at 30 seconds; failed again in targeted rerun |
| 06: popup signup and dismissal | Passed | HTTP 200, incorrect-user dialog, signup destination and dismissal verified |
| 07: unrecognized username format | Passed | HTTP 200, business status 404, observed API message and matching popup verified |
| 08: whitespace-only values | Failed | No actionable required-field feedback visible; known issue LOGIN-OBS-01 |
| 09: recovery link | Passed | HTTP 200, recovery path and email field verified |
| 10: signup link | Passed | HTTP 200, signup path and form field verified |
| 11: contact link | Passed | HTTP 200, contact path and form field verified |
| 12: password accessible name | Failed | Expected Password; received UserPasswordname; known issue LOGIN-OBS-02 |
| 13: supplied valid credentials | Blocked, not executed | Secure MCP credential access and successful behavior not established |
| 14: configured user / wrong password | Blocked, not executed | Secure MCP credential access and expected rejection behavior not established |

## Confirmed defects

### LOGIN-OBS-01: no user feedback for whitespace-only input

- Suggested priority: P2.
- Reproduction: open homepage, enter three ASCII spaces in Username and Password, click Log in.
- Expected: show actionable required-field feedback and remain unauthenticated.
- Actual: no visible required-field feedback within the assertion timeout; homepage remains displayed.
- API context: prior MCP exploration reproduced HTTP 422 with `username: ["The username field is required."]` and `password: ["The password field is required."]`. The suite retains API checks if a sign-in request occurs; no raw response-body attachment was captured during this run.
- Evidence: [case 08 error context](../../test-results/20261213-164230-login-1ec29a09/login-SCA-LOGIN-08-whitesp-fb016-ble-required-field-feedback-sca-chromium/error-context.md), [original exploration](../../exploration/login-exploration.md).

### LOGIN-OBS-02: incorrect accessible name on password input

- Suggested priority: P2.
- Reproduction: open homepage and inspect the password input's accessible name.
- Expected: Password.
- Actual: UserPasswordname, from its `aria-label`.
- Evidence: [case 12 error context](../../test-results/20261213-164230-login-1ec29a09/login-SCA-LOGIN-12-passwor-329d5-the-correct-accessible-name-sca-chromium/error-context.md). The input is masked correctly; its accessible name is the defect.

## Failures under investigation

- Case 03: Password Required! was absent in this run but appeared during MCP investigation and the unchanged targeted rerun. Classify as intermittent behavior across separate runs; Playwright's raw flaky count is zero because retries are disabled. Root cause is not confirmed.
- Case 04: Username Required! was absent in both runner attempts but appeared during MCP investigation. This difference does not establish an application or script defect by itself.
- Case 05: the expected sign-in response did not arrive within 30 seconds in both runner attempts. The same data produced HTTP 200 and an incorrect-user popup during MCP investigation; case 06 using the same synthetic username also passed in the full suite. A different invalid username passed in case 07. Do not infer that invalid-user handling is universally broken.
- Public sign-in JavaScript inspection showed an external `https://checkip.amazonaws.com/` request is awaited before sign-in. This is a possible dependency to investigate, not a confirmed cause of the timeout. No request-failure evidence was captured for the runner timeout.
- MCP investigation observed no page errors or sign-in requests for missing-field cases, and HTTP 200 for invalid-user submission. This investigation was separate from the suite and is not counted as extra automated passes.

No confirmed script issue was identified. Assertions and scripts were left unchanged. A [targeted unchanged rerun](../20261213-164418-login-a2b5b88e/login-report.md) preserved the original failures and provides additional evidence; it does not replace this full-run result.

## Evidence and limitations

- [HTML report](html/index.html)
- [Raw machine-readable results](../../test-results/20261213-164230-login-1ec29a09/results.json)
- [Case 03 error context](../../test-results/20261213-164230-login-1ec29a09/login-SCA-LOGIN-03-required-field-feedback-for-username-only-sca-chromium/error-context.md)
- [Case 04 error context](../../test-results/20261213-164230-login-1ec29a09/login-SCA-LOGIN-04-required-field-feedback-for-password-only-sca-chromium/error-context.md)
- [Case 05 error context](../../test-results/20261213-164230-login-1ec29a09/login-SCA-LOGIN-05-unknown-e35c9-ows-incorrect-user-feedback-sca-chromium/error-context.md)

Screenshots, traces, and videos were disabled as reviewed. Supplied credentials were not used in this suite, logged, or included in this report. Success login, actual-account wrong-password behavior, other browsers, account lockout/rate limits, session persistence, and database state remain untested. CDB was not run. Further root-cause evidence is required before changing assertions or application expectations.
