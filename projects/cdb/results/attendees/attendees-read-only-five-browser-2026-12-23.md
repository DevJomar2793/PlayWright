# CDB Attendees read-only execution — 2026-12-23

Run ID: `7f463c81-641b-439d-a1dc-813da83c5afa`. Target: approved CDB Staging. Command: `CDB_AUTH_POST_BUDGET=1 npm run test:cdb-attendees`. One worker, zero retries, 1440×900 viewport, Chromium/Chrome/Edge/Firefox/WebKit. The config excluded `@write`; global setup allowed one login POST. No attendee POST, Save, Edit, Delete, import, or Send test was executed. The initial sandbox attempt stopped at browser launch before login or test execution; the reported results are from the subsequent browser-enabled run. Duration reported by Playwright: 3.3 minutes.

| Browser | Passed | Failed | Skipped | Notes |
| --- | ---: | ---: | ---: | --- |
| Chromium | 21 | 2 | 1 | ATT-08, ATT-11 failed |
| Chrome | 22 | 1 | 1 | ATT-11 failed |
| Edge | 22 | 1 | 1 | ATT-11 failed |
| Firefox | 22 | 1 | 1 | ATT-11 failed |
| WebKit | 21 | 2 | 1 | ATT-08, ATT-11 failed |
| **Total** | **108** | **7** | **5** | 120 discovered and reached |

The five skips are ATT-04 country-input interaction: the live contacts dataset had no value meeting the script's three-character fixture condition. This is a data prerequisite, not a passing functional search case. ATT-09 unfiltered pagination passed in all five browsers, including UI page-count, navigation, eight-column multiset, and revisited-page comparisons. Functional search accuracy, combined filtering, and filtered pagination remained unimplemented/blocked by the plan and were not counted as passed.

## Failure analysis

All seven failures occurred in the read-only network monitor's **unclassified cancellation** assertion after the test body. The assertion did not hide or ignore the requests. ATT-08 failed in Chromium and WebKit; ATT-11 failed in all five browsers. Sanitized details show canceled GET static scripts and GET Next.js router-prefetch fetches. Chromium reported `net::ERR_ABORTED`; WebKit reported `cancelled`. Some prefetches had `next-router-prefetch=1` and `rsc=1`, but the monitor did not establish a qualifying navigation for these failures. The canceled static scripts had no such prefetch headers. No canceled `/api/` request was listed in the sampled failure details. Existing UI/data assertions in these tests reached teardown without a reported failure, but the cases are **failed**, not passed.

Classification: **unresolved network/automation classification**. The available result does not prove the canceled scripts were harmless, nor that they impaired a required feature. Preserve this failure until their initiation and navigation context are verified. The script's route-only exemptions must not be broadened without evidence. No application defect is confirmed by this run.

The built-in [Playwright HTML report](../../../test-results/html-report/index.html) contains the individual test results and sanitized failure details. Automatic screenshots, traces and video were disabled for attendee privacy. The seven generated failure-context files were checked without printing their contents: none contained an email-pattern match or the `All attendees` table heading; this is a limited artifact check, not a guarantee that every possible personal string is absent.
