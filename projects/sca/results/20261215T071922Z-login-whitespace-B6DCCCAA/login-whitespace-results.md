# SCA-LOGIN-08 whitespace investigation

## Root cause

In the [Playwright MCP exploration](../../exploration/login-exploration.md#sca-login-08-focused-playwright-mcp-recheck), both fields held three ASCII spaces immediately before submit. Both fill and sequential typing sent those same values in a single `POST /api/web/signin`. The server treated the spaces as missing input and returned HTTP 422.

```json
{
  "username": ["The username field is required."],
  "password": ["The password field is required."]
}
```

The login form stayed at `/`. The inline container below Password remained blank and no popup appeared. Genuinely empty fields produced **Username & Password Required!** below Password without an API call. The failure is a frontend validation and feedback defect. The MCP reproduction did not rely on the Playwright Test assertion.

## Script changes

The [test](../../../../tests/sca/login/login.spec.ts) now asserts both pre-submit values, verifies the request and response when submitted, and records safe API assertions as an attachment. It checks the exact combined message and its position below Password, absence of unexpected dialogs, and the signed-out route. Known UI failure expectations remain active.

## Five consecutive Chromium executions

One worker, zero retries, a fresh browser context per repetition, and identical staging inputs. Each run reached the same UI assertion after validating the payload and API response.

| Run | Duration | API | Inline feedback | Outcome |
| --- | --- | --- | --- | --- |
| 1 | 63.3 s | HTTP 422, both field errors verified | Blank | Failed |
| 2 | 63.4 s | HTTP 422, both field errors verified | Blank | Failed |
| 3 | 62.9 s | HTTP 422, both field errors verified | Blank | Failed |
| 4 | 63.3 s | HTTP 422, both field errors verified | Blank | Failed |
| 5 | 63.3 s | HTTP 422, both field errors verified | Blank | Failed |

**Totals** 0 passed, 5 failed, 0 skipped.

[HTML report](html/index.html) · [JSON results](results.json) · [Redacted failure screenshot](../../screen_shots/20261215T071922Z-login-whitespace-B6DCCCAA/chromium-41d3fd2474a19feb00a1-1c34532a1d71dba9e2e4-0.png)
