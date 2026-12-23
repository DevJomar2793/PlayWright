# CDB Attendees read-only execution — 140 cases — 2026-12-23

Run ID: `467b7bde-40bd-4421-ab6b-9cab00d807a1`. Command: `CDB_AUTH_POST_BUDGET=1 npm run test:cdb-attendees`. Target: approved CDB Staging. Browser projects: Chromium, Chrome, Edge, Firefox and WebKit at 1440×900. One worker, zero retries, one bounded authentication POST. `@write` remained excluded; the browser non-read guard recorded no attendee/import write attempts in passing cases. No attendee creation, edit, delete or import was executed. Playwright duration: 4.4 minutes.

| Browser | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: |
| Chromium | 28 | 0 | 0 |
| Chrome | 28 | 0 | 0 |
| Edge | 28 | 0 | 0 |
| Firefox | 28 | 0 | 0 |
| WebKit | 28 | 0 | 0 |
| **Total** | **140** | **0** | **0** |

All four read-only upload cases passed in each browser (20/20): import view/Back/Close, actual authenticated template GET contract, unsupported-extension UI validation, and unchanged contacts after leaving import. The template test verified GET HTTP 200, Excel MIME/disposition and a nonempty response body. No mocked response was used. The corrected two-letter Country input interaction also passed in all five browsers; the earlier country skips remain historical results.

The existing access, baseline API, unfiltered eight-column list/pagination, search-input, Tradeshow-control, sort-indicator and Add-form read-only checks passed. This does **not** establish functional search result matching, combined filter semantics, filtered pagination, workbook schema, actual preview POST validation, or import persistence. Those scenarios remain blocked by unconfirmed requirements and/or separate write authorization in the plans.

Evidence: [built-in Playwright HTML report](../../../test-results/html-report/index.html). Screenshot, trace and video capture stayed disabled for attendee privacy. The earlier [108/7/5 full-suite result](attendees-read-only-five-browser-2026-12-23.md) and [10/10 targeted result](attendees-cancellation-fix-2026-12-23.md) remain separate historical executions.
