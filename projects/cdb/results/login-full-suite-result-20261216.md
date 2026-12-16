# CDB login full-suite result — 2026-12-16

## Scope and verified locator

Playwright MCP confirmed that `/login` initially has one global alert, the empty Next.js route announcer outside **Log in to your workspace**. After a synthetic invalid login returns HTTP 401, a second, visible alert with `Incorrect email or password.` appears inside that region. `tests/cdb/login/login.spec.ts` already used the reusable region-scoped `loginAlert()` helper for all login alert checks; no unscoped alert locator remained.

## Script review and corrections

- The logo link's current accessible name is `SCA Contact Database home`. Updated CDB-LOGIN-01 and CDB-LOGIN-11 to use that exact, verified name.
- MCP verified that both home links settle on the public homepage `/` after the landing heading appears. The earlier `/login` observation was an immediate read before navigation completed. CDB-LOGIN-11 now waits for the public heading and Log in link, then asserts the final `/` route.
- Reopening `/login` in the same page returned a valid cached HTTP 304 in Firefox and WebKit and could race with the previous navigation. CDB-LOGIN-11 now checks each link in its own fresh signed-out browser context, preserving the HTTP 200 assertion in `open()` and preventing interaction between checks.
- Native required-field checks, login POST count and payload shape, HTTP 200/401 responses, UI feedback, and authentication route guards were retained. No timeout, retry, or skip was added. The existing CDB-LOGIN-13 security assertion was retained and remains failing on the application defect.
- The related [exploration](../exploration/login-exploration.md) and [approved plan](../plan/login-test-plan.md) were corrected to state the verified public-homepage destination.

## Execution results

Final command: `npm run test:cdb-login -- --retries=0` (one worker; all five configured desktop projects).

| Browser project | Passed | Failed | Skipped | Blocked | Failure |
| --- | ---: | ---: | ---: | ---: | --- |
| Chromium | 12 | 1 | 0 | 0 | CDB-LOGIN-13 |
| Google Chrome | 12 | 1 | 0 | 0 | CDB-LOGIN-13 |
| Microsoft Edge | 12 | 1 | 0 | 0 | CDB-LOGIN-13 |
| Firefox | 12 | 1 | 0 | 0 | CDB-LOGIN-13 |
| WebKit | 12 | 1 | 0 | 0 | CDB-LOGIN-13 |
| **Total** | **60** | **5** | **0** | **0** | **One distinct application defect** |

[Final HTML report](2026-12-16T06-59-02-733Z-cdb-login-7fc58a1d/html/index.html) · [Machine-readable results](2026-12-16T06-59-02-733Z-cdb-login-7fc58a1d/results.json)

Before the final run, an interrupted exploratory run and a complete 58-pass/7-fail run identified the CDB-LOGIN-11 navigation and cache issues. A focused five-browser run then confirmed CDB-LOGIN-11 passed in all projects. The final full run above is the authoritative outcome after those corrections.

## Confirmed application defect

**CDB-LOGIN-13: credentials enter the URL when JavaScript is unavailable.** In a fresh browser context with JavaScript disabled, submitting synthetic, nonsecret email and password values places `email` and `password` parameters in the `/login` URL. Expected behavior is that credentials never appear in a URL. The defect reproduced across all five desktop projects. No actual configured credentials were used in this case. The application should use a safe form fallback or block submission when JavaScript is unavailable; the test expectation should remain in place until that fix is verified.

No other application defect or remaining automation failure was found in this full run. The application source was not changed.

## Recheck of alert assertions and full suite

Playwright MCP rechecked both states in fresh contexts. Empty submission left only the Next.js route announcer globally, zero alerts inside **Log in to your workspace**, and zero sign-in POSTs. Synthetic invalid submission produced one visible alert inside that region with `Incorrect email or password.`, alongside the announcer. A script search confirmed that all four alert assertions already use the region-scoped `loginAlert()` helper and Playwright web-first `toHaveText()` or `toHaveCount()` checks. No script change was needed for this recheck.

The entire five-browser suite was executed again with `npm run test:cdb-login -- --retries=0`. Results: **60 passed, 5 failed, 0 skipped, 0 blocked**. CDB-LOGIN-01 through CDB-LOGIN-12 passed on every desktop browser. The only failures were CDB-LOGIN-13 on Chromium, Chrome, Edge, Firefox, and WebKit, reproducing the same confirmed application defect. [Latest HTML report](2026-12-16T07-02-19-320Z-cdb-login-b68bfaec/html/index.html) · [Latest JSON results](2026-12-16T07-02-19-320Z-cdb-login-b68bfaec/results.json).
