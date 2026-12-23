# CDB Attendees canceled-request investigation and targeted result — 2026-12-23

Historical failure run: [108 passed, 7 failed, 5 skipped](attendees-read-only-five-browser-2026-12-23.md). Its [Playwright HTML report](../../../test-results/html-report-7f463c81-641b-439d-a1dc-813da83c5afa/index.html) was preserved before the targeted rerun. The original seven failures remain historical failures.

## Read-only MCP investigation

The failed cases reloaded `/contacts` to reset sorting or refresh the list after Cancel. MCP showed that a same-path document navigation was issued and returned HTTP 200, while pending GET Next.js route prefetches with `next-router-prefetch: 1` and `rsc: 1` were canceled. Repeated same-path navigation also canceled GET static scripts and stylesheets without prefetch headers. The page and Add control remained usable, but those static resources are not proven harmless by their route or method alone. No attendee write was performed. The existing network monitor correctly kept these requests unclassified; it was not loosened.

## Automation fix

- ATT-08 now returns to Page 1 with the existing numbered control and clears sort through the approved `ascending → none` click cycle. The earlier sorted eight-column multiset assertion and indicator assertions remain.
- ATT-11 now performs a fresh authenticated direct GET `/api/contacts` after Cancel, without reloading `/contacts`. The response contract, total, IDs, unchanged-record comparison, form closure and URL assertions remain. Browser GET and direct GET evidence are annotated separately.
- No search/filter matching rule, backend validation, write behavior, or application source was changed. The monitor still fails on unclassified canceled scripts, non-prefetch fetches, API cancellations, navigation failures, console errors and unauthorized writes.

## Verification and limits

TypeScript compilation and test discovery passed; 120 tests remain discoverable across the five configured browser projects. A read-only MCP trial of the revised interaction sequence reported zero failed requests, HTTP 200 for the fresh contacts GET, and a closed Add form.

Targeted command: `CDB_AUTH_POST_BUDGET=1 npm run test:cdb-attendees -- --grep 'CDB-ATT-(08|11)'`. Run ID: `9e523563-eaf3-4f14-b290-9159a9a121a5`. One worker, zero retries, approved Staging target, 1440×900 viewport, one bounded login POST, no attendee writes. **10 passed, 0 failed, 0 skipped** in 40.2 seconds: ATT-08 and ATT-11 passed in Chromium, Chrome, Edge, Firefox and WebKit. See the current [Playwright HTML report](../../../test-results/html-report/index.html).

The full 120-case suite was not rerun after this targeted fix. Country-input fixture skips and blocked functional search/filter/pagination coverage remain as recorded in the plan. A future cancellation outside this interaction path must still be investigated rather than automatically ignored.
