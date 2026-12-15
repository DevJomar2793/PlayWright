# SCA-LOGIN-15 sign-out response investigation

## Root cause and API evidence

The earlier failed Chromium run reported an undefined sign-in business status in the shared `submitConfiguredAccount()` helper. The real successful `POST /api/web/signin` returned HTTP 200 and JSON with numeric `LoginStatus: 200`. Chromium could lose access to that response body as the app redirected, and the old parser had treated the read failure as a missing business status. The real response allowed account selection and displayed My Accounts and Seller Account.

The [staging exploration](../../exploration/login-exploration.md#sca-login-15-sign-out-response-recheck) independently verified that Cancel closed the confirmation, kept the Dashboard visible, and sent zero sign-out requests. Confirming Sign Out sent exactly one `POST /api/web/signout`. Staging returned HTTP 200 and:

```json
{"status":200,"message":"Logged Out"}
```

The browser returned to the login page. A direct Dashboard revisit returned HTTP 302 and redirected the same browser context back to login.

## Script review

The [revised spec](../../../../tests/sca/login/login.spec.ts) uses a single capture helper for both endpoints. It reads the real upstream body before forwarding the original response to Chromium so navigation cannot race the JSON read. It retains the sign-in business-status check and adds sign-out JSON assertions. Request counters and the protected Dashboard revisit remain active. Reports record only whitelisted status, message, route, and count fields.

## Five consecutive Chromium repetitions

One worker, zero retries, and fresh browser contexts. Each iteration passed all three cases. The sign-out evidence in every SCA-LOGIN-15 execution recorded zero Cancel POSTs, one confirmation POST, HTTP 200 with status 200 and Logged Out, and an HTTP 302 Dashboard redirect to login.

| Repetition | SCA-LOGIN-13 | SCA-LOGIN-15 | SCA-LOGIN-17 |
| --- | --- | --- | --- |
| 1 | Passed | Passed | Passed |
| 2 | Passed | Passed | Passed |
| 3 | Passed | Passed | Passed |
| 4 | Passed | Passed | Passed |
| 5 | Passed | Passed | Passed |

**Totals** 15 passed, 0 failed, 0 skipped.

[Playwright HTML report](html/index.html) · [Machine-readable results](results.json) · [Sign-out confirmation screenshot](../../screen_shots/login-signout-response/sign-out-confirmation-1797321072317.png)
