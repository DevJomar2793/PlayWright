# CDB login alert review and full-suite result — 2026-12-16

Playwright MCP inspected `/login` and submitted synthetic invalid credentials. The accessibility snapshot initially exposed an empty alert outside the named login region. After submission, a visible `.error-notice[role="alert"]` inside **Log in to your workspace** displayed `Incorrect email or password.`. The existing `loginAlert(page)` helper in `tests/cdb/login/login.spec.ts` scopes to that region. All four affected assertions use that helper with web-first `toHaveText()` or `toHaveCount()`; no unscoped login alert assertion remains. No script change was needed.

Command: `npm run test:cdb-login -- --retries=0`. The first sandbox run could not launch browser processes and never reached the application. The approved browser launch reran the same full suite with one worker and no retries.

| Browser | Passed | Failed | Skipped | Blocked |
| --- | ---: | ---: | ---: | ---: |
| Chromium | 12 | 1 | 0 | 0 |
| Chrome | 12 | 1 | 0 | 0 |
| Edge | 12 | 1 | 0 | 0 |
| Firefox | 12 | 1 | 0 | 0 |
| WebKit | 12 | 1 | 0 | 0 |
| **Total** | **60** | **5** | **0** | **0** |

CDB-LOGIN-04 through CDB-LOGIN-10 passed in every browser (35/35). The only failing case was CDB-LOGIN-13 in all five browsers. With JavaScript disabled, submitting synthetic credentials places an `email` query parameter in the `/login` URL. Expected: credentials do not enter URL query parameters. Actual: the email key is present. The existing test also checks the password key, but execution stops at the failing email assertion, so this run does not establish that key's result. This is an application defect and was left visible in the suite.

Evidence: [HTML report](2026-12-16T07-54-59-260Z-cdb-login-87df1f63/html/index.html) and [JSON results](2026-12-16T07-54-59-260Z-cdb-login-87df1f63/results.json).
