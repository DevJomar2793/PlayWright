# SCA login targeted rerun

- Project / feature: SCA / login
- Environment: https://www-test.scrapcatapp.com/
- Run: `20261213-164418-login-a2b5b88e`
- Started: 2026-12-13 16:44:18 UTC / 2026-12-14 00:44:18 Asia/Manila
- Duration: 39.8 seconds
- Browser: Chromium headless; one worker; no retries
- Scope: cases 03, 04, and 05 only, unchanged from the approved scripts.

## Results

**3 executed: 1 passed, 2 failed, 0 skipped.** Nine other scripted cases were not selected, not skipped. The two authenticated scenarios remain blocked outside this suite.

| Case | Outcome | Details |
| --- | --- | --- |
| 03: username only | Passed | Password Required! appeared; unchanged test had failed in the full run |
| 04: password only | Failed | Username Required! did not appear within five seconds |
| 05: invalid username/password | Failed | Sign-in response wait timed out at the 30-second test timeout |

These results confirm cross-run inconsistency for case 03 and repeated runner failures for 04 and 05. They do not establish root cause. No assertions were weakened, scripts changed, or failed evidence overwritten. See the [full-run report](../20261213-164230-login-1ec29a09/login-report.md) for the overall 12-case result, confirmed UI defects, and separate MCP investigation.

## Evidence

- [HTML report](html/index.html)
- [Raw results](../../test-results/20261213-164418-login-a2b5b88e/results.json)
- [Case 04 error context](../../test-results/20261213-164418-login-a2b5b88e/login-SCA-LOGIN-04-required-field-feedback-for-password-only-sca-chromium/error-context.md)
- [Case 05 error context](../../test-results/20261213-164418-login-a2b5b88e/login-SCA-LOGIN-05-unknown-e35c9-ows-incorrect-user-feedback-sca-chromium/error-context.md)

Screenshots, traces, and videos were not collected. No supplied credentials or authentication tokens were used or recorded.
