# SCA-LOGIN-08 repeat verification

## Confirmed application defect

[Playwright MCP evidence](../../exploration/login-exploration.md#recurring-whitespace-failure) shows that the frontend only recognizes literal empty strings as missing input. The whitespace-only submission sent the untrimmed values to `POST /api/web/signin`. The API returned HTTP 422 and both required-field errors. The sign-in response handler does not render those field-error arrays, so `#logRes` stayed blank, and no popup appeared. The genuinely empty control showed the exact combined message below Password without making a sign-in request.

## Automation review

The [existing test](../../../../tests/sca/login/login.spec.ts) verifies the exact pre-submit values, API payload and response, inline text and position, popup absence, and signed-out route. The control confirmed the expected locator. The test, timeouts, and assertions were kept as written, and application code was untouched.

## Five consecutive Chromium runs

One worker, zero retries, identical staging configuration and whitespace data, and a fresh browser context per repetition.

| Run | Duration | API validation | UI outcome |
| --- | --- | --- | --- |
| 1 | 63.6 s | HTTP 422 with both required-field errors verified | Failed: blank `#logRes` |
| 2 | 63.3 s | HTTP 422 with both required-field errors verified | Failed: blank `#logRes` |
| 3 | 63.3 s | HTTP 422 with both required-field errors verified | Failed: blank `#logRes` |
| 4 | 63.2 s | HTTP 422 with both required-field errors verified | Failed: blank `#logRes` |
| 5 | 66.4 s | HTTP 422 with both required-field errors verified | Failed: blank `#logRes` |

**Totals** 0 passed, 5 failed, 0 skipped. No retries ran.

[HTML report](html/index.html) · [Machine-readable results](results.json) · [Masked failed-run screenshot](../../screen_shots/20261215T080255Z-login-whitespace-recheck-3D9822F9/chromium-41d3fd2474a19feb00a1-1c34532a1d71dba9e2e4-0.png)
