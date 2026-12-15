# SCA Login response capture recheck

## Root cause and response evidence

The [staging exploration](../../exploration/login-exploration.md#sca-login-13--15-and--17-sign-in-response-recheck) found that successful sign-in returned HTTP 200 and top-level numeric `LoginStatus: 200`. Chromium no longer exposed the response body when the app navigated to `/account_selection`. The old helper caught that read error and returned an undefined status. The prior Chromium report recorded that failure in SCA-LOGIN-13 and SCA-LOGIN-15. SCA-LOGIN-17 verified navigation without reading the success body at that time.

All three observed outcomes used `POST /api/web/signin` and returned HTTP 200 with application/json. Success returned numeric `LoginStatus: 200` plus private fields omitted from the evidence. Unknown username returned numeric `LoginStatus: 404` with a string `Result`. Correct username with incorrect password returned numeric `LoginStatus: 402` and string `Result` of “Incorrect Password”.

The [revised spec](../../../../tests/sca/login/login.spec.ts) reads the actual upstream JSON before forwarding the unmodified response. It reports unreadable JSON or a missing numeric status explicitly. The three shared-helper callers now assert HTTP 200 and business status 200, one sign-in POST, and the My Accounts page with Seller Account visible at `/account_selection`.

## Five consecutive Chromium repetitions

One worker, zero retries, and fresh contexts. All 15 JSON attachments confirmed one sign-in POST per case, HTTP 200, numeric `LoginStatus: 200`, and `/account_selection`. SCA-LOGIN-15 also passed its sign-out confirmation and protected Dashboard revisit checks.

| Repetition | SCA-LOGIN-13 | SCA-LOGIN-15 | SCA-LOGIN-17 |
| --- | --- | --- | --- |
| 1 | Passed | Passed | Passed |
| 2 | Passed | Passed | Passed |
| 3 | Passed | Passed | Passed |
| 4 | Passed | Passed | Passed |
| 5 | Passed | Passed | Passed |

**Totals** 15 passed, 0 failed, 0 skipped.

[Playwright HTML report](html/index.html) · [Machine-readable results](results.json) · [Redacted My Accounts screenshot](../../screen_shots/login-success-response/my-accounts-1797320535040.png)
