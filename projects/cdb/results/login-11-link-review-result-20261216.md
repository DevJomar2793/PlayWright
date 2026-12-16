# CDB-LOGIN-11 link review and execution — 2026-12-16

Playwright MCP verified the login page exposes two visible links named **Back to home** and **SCA Contact Database home**, each with `href="/"`. Clicking each link reached the public homepage. A subsequent visit to `/dashboard` redirected to `/login`, confirming the session remained signed out.

The test uses exact accessible names for both links. CDB-LOGIN-11 now explicitly asserts visibility and href, groups the existing flow into numbered `test.step()` sections, and checks the dashboard route guard after each link. CDB-LOGIN-01 already uses the exact **SCA Contact Database home** locator and required no change. No timeout, retry, or skip was added.

Discovery selected CDB-LOGIN-11 once in each desktop project. Execution command: `npm run test:cdb-login -- --grep CDB-LOGIN-11 --retries=0`.

| Browser | Result |
| --- | --- |
| Chromium | Passed |
| Chrome | Passed |
| Edge | Passed |
| Firefox | Passed |
| WebKit | Passed |

Total: **5 passed, 0 failed, 0 skipped, 0 blocked**. No remaining issue was observed in this case. Other login cases were not executed in this focused run.

Evidence: [HTML report](2026-12-16T08-00-31-259Z-cdb-login-2879a690/html/index.html) and [JSON results](2026-12-16T08-00-31-259Z-cdb-login-2879a690/results.json).
