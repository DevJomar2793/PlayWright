# CDB-LOGIN-13 security investigation — 2026-12-16

## Root cause and observed behavior

Playwright MCP opened `/login` with JavaScript disabled in a fresh browser context and used generated synthetic credentials. The login form has **no `method` attribute** and **no `action` attribute**. Its effective browser values are `method="get"` and action `/login`. Native submission sent a **GET navigation request** to `/login` with both `email` and `password` query keys. Both keys remained in the final browser URL. Only key presence was recorded; credential values were omitted.

Without JavaScript, the browser uses the form's GET default and serializes the named fields into the URL. This can expose credentials in browser history and systems that record or receive URLs, such as access logs, monitoring, and referrer destinations. HTTPS does not remove those URL copies.

**Recommended developer fix:** provide an explicit, server-supported `method="post"` and safe form `action` for the no-JavaScript path. Handle the POST body without redirects that place credentials in URLs. Verify the outgoing request and final URL contain neither credential key with JavaScript disabled.

## Test update and execution

CDB-LOGIN-13 retains the existing security expectation and now uses independent soft assertions for the email and password keys in both the outgoing navigation request URL and final browser URL. It generates synthetic values at runtime, records only key presence, and clears the visible fields before failure evidence is captured. No application code, timeout, retry, or skip was changed.

Command: `npm run test:cdb-login -- --grep CDB-LOGIN-13 --retries=0` (one worker; all five desktop browser projects).

| Browser | Result | Soft assertion failures |
| --- | --- | ---: |
| Chromium | Failed | 4 |
| Chrome | Failed | 4 |
| Edge | Failed | 4 |
| Firefox | Failed | 4 |
| WebKit | Failed | 4 |

**Total: 0 passed, 5 failed, 0 skipped, 0 blocked.** In each browser, the outgoing request and final URL contained both credential keys. This is one application defect reproduced across five browsers. A scan of the generated text and report files found no generated synthetic credential values.

Evidence: [HTML report](2026-12-16T08-08-13-118Z-cdb-login-c2c07873/html/index.html) and [JSON results](2026-12-16T08-08-13-118Z-cdb-login-c2c07873/results.json).
