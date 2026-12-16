# CDB login alert locator fix — 2026-12-16

## Verified UI behavior

Playwright MCP opened `/login` in a fresh Chromium context and submitted synthetic invalid credentials. Before submission, the page had one alert: the empty, visually hidden Next.js `#__next-route-announcer__`. The rejected `POST /api/session/login` returned HTTP 401. After submission, the page had two alerts: a visible `.error-notice[role="alert"]` with `Incorrect email or password.` inside the named **Log in to your workspace** region, and the separate empty route announcer outside that region. The region contains exactly one alert after rejection.

## Script change

In `tests/cdb/login/login.spec.ts`, added one region-scoped `loginAlert(page)` locator. CDB-LOGIN-04, 05, and 06 now use `toHaveText('Incorrect email or password.')`; CDB-LOGIN-07, 08, 09, and 10 use `toHaveCount(0)` on the same scoped locator. The alert's unnecessary `expect.poll()` was removed. No `.first()` or `.nth()` was used to resolve the alert. API status, response shape, request count, route guard, and authentication checks remain in place.

The remaining `expect.poll()` calls inspect sanitized URL path/origin or computed DOM measurements such as natural image dimensions and layout geometry. They do not query a normal locator text or attribute that can use an equivalent web-first assertion; the URL checks intentionally avoid printing full credential-bearing URLs on assertion failure.

## Execution

Command: `npm run test:cdb-login -- --project=chromium --grep 'CDB-LOGIN-0[4-9]|CDB-LOGIN-10' --retries=0`

| Attempt | Passed | Failed | Skipped | Blocked / environment | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| Sandbox launch | 0 | 7 runner-reported | 0 | 7 did not reach the page | Chromium startup was denied by macOS sandbox permissions. [Runner report](2026-12-16T06-32-38-261Z-cdb-login-749d2f2b/html/index.html). |
| Approved browser launch | 7 | 0 | 0 | 0 | CDB-LOGIN-04 through CDB-LOGIN-10 passed in Chromium, one worker, retries disabled. [HTML report](2026-12-16T06-32-54-445Z-cdb-login-51ba9748/html/index.html), [JSON results](2026-12-16T06-32-54-445Z-cdb-login-51ba9748/results.json). |

The sandbox attempt is an execution-environment failure, not an application or assertion failure. No other login cases or browser projects were executed for this focused change.

## Fresh verification of the same request

A second Playwright MCP check again received HTTP 401 for synthetic invalid credentials. Immediately at response arrival, only the empty Next.js route announcer was present; after the UI rendered, the **Log in to your workspace** region contained exactly one visible error alert with `Incorrect email or password.` while the route announcer remained outside it. This timing confirms why the web-first `toHaveText()` assertion is appropriate.

The existing script already contained the scoped `loginAlert()` helper, and a search found no unscoped `getByRole('alert')` calls. No further script edit was needed. Re-executing CDB-LOGIN-04 through CDB-LOGIN-10 on Chromium with one worker and retries disabled produced **7 passed, 0 failed, 0 skipped, 0 blocked**. [HTML report](2026-12-16T06-36-40-050Z-cdb-login-f05100af/html/index.html), [JSON results](2026-12-16T06-36-40-050Z-cdb-login-f05100af/results.json).

## Five-browser compatibility verification

Playwright MCP reconfirmed that a synthetic rejected login returns HTTP 401 and creates exactly one visible `Incorrect email or password.` alert inside **Log in to your workspace**, alongside a separate Next.js route announcer outside that region. The current script already uses the region-scoped `loginAlert()` in every affected case, with web-first `toHaveText()` and `toHaveCount()` assertions. No alert-locator edit was necessary.

Discovery found CDB-LOGIN-04 through CDB-LOGIN-10 on Chromium, Chrome, Edge, Firefox, and WebKit: 35 selections in one feature file. The first five-browser execution had **34 passed and 1 failed**, with no skips or retries. The only failure was CDB-LOGIN-10 in Firefox: the browser normalized whitespace-only email to an empty value and blocked submission, but set `typeMismatch: true` instead of `valueMissing: true`. This was a browser-specific native validity difference, not an alert-locator or authentication failure. [First-run HTML report](2026-12-16T06-40-28-079Z-cdb-login-827a57d4/html/index.html).

A focused Firefox browser check confirmed `valueIsEmpty: true`, `valid: false`, `valueMissing: false`, `typeMismatch: true`, and email focus after submission. CDB-LOGIN-10 now asserts the empty value, invalid state, and the verified native validity flag for the selected browser. It still requires no login POST, no login error alert, and no authenticated Dashboard access. No other case or configuration changed.

The same 35-case command was rerun with one worker and retries disabled. Final results: **35 passed, 0 failed, 0 skipped, 0 blocked**—seven passes on each desktop browser. [Final HTML report](2026-12-16T06-42-44-045Z-cdb-login-f18daa12/html/index.html), [JSON results](2026-12-16T06-42-44-045Z-cdb-login-f18daa12/results.json).

## Required-field follow-up

Playwright MCP submitted the login form with both fields empty. The only global alert was the empty Next.js route announcer; the **Log in to your workspace** region had zero alerts. Both fields reported native required validation, email received focus, the URL stayed on `/login`, and zero `POST /api/session/login` requests occurred.

The current script already uses the region-scoped `loginAlert()` helper for CDB-LOGIN-07 through CDB-LOGIN-10 and for the rejected-credential cases. A search found no unscoped alert assertions, so no script edit was needed for this follow-up. CDB-LOGIN-07 through CDB-LOGIN-10 were executed across Chromium, Chrome, Edge, Firefox, and WebKit with retries disabled: **20 passed, 0 failed, 0 skipped, 0 blocked**. Each browser passed all four cases. [HTML report](2026-12-16T06-45-35-586Z-cdb-login-0e1dd43d/html/index.html), [JSON results](2026-12-16T06-45-35-586Z-cdb-login-0e1dd43d/results.json).
