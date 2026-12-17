# CDB dashboard race fix results — 17 December 2026

## Outcome

The CDB-DASH-05 `Network.getResponseBody` failure was a test-script race. Login already navigated to `/dashboard` and started Dashboard API requests. The old helpers registered response listeners after login, navigated to `/dashboard` a second time, and sometimes read an outbox response body after its document had been replaced. Playwright MCP confirmed the direct post-login Dashboard navigation and first-load API sequence in [the API sequence exploration](../exploration/dashboard-api-sequence-exploration-2026-12-17.md).

`tests/cdb/dashboard/dashboard.spec.ts` now registers the requested API listeners before the Log in click and reads requested JSON bodies as their responses arrive. The helpers reuse the first Dashboard load. The Dashboard HTTP 200 check uses a context-associated API request without navigating the page. CDB-DASH-04, 05–08, 09, 10, and 12 use the captured first-load data. CDB-DASH-05's range buttons are scoped to the Activity period group after an ambiguous accessible-name locator appeared in the first post-fix run. CDB-DASH-11's layout assertion uses web-first polling after resize and retains its overflow and geometry requirements. No application source, mock responses, fixed delays, or API and chart assertions were removed.

## Execution evidence

All runs used the authorized CDB staging environment and `--retries=0`. Counts below are actual Playwright JSON results, not discovery counts.

| Source run | Browser and scope | Passed | Failed | Skipped | Finding |
| --- | --- | ---: | ---: | ---: | --- |
| `2026-12-17T06-14-04-469Z-cdb-dashboard-1d3fb847` | Edge, initial 12 cases | 7 | 5 | 0 | CDB-DASH-05–08 failed at delayed outbox `response.json()`; CDB-DASH-11 failed at immediate resize geometry check. |
| `2026-12-17T06-29-09-123Z-cdb-dashboard-62ab41b0` | Edge, first post-response-fix 9 cases | 8 | 1 | 0 | CDB-DASH-05 exposed the ambiguous Last 7 days locator; the response-body error did not recur. |
| `2026-12-17T06-30-07-100Z-cdb-dashboard-26b3ee70` | Edge, affected cases, repeat 1 | 9 | 0 | 0 | Passed. |
| `2026-12-17T06-30-32-324Z-cdb-dashboard-dcd8a1e6` | Edge, affected cases, repeat 2 | 9 | 0 | 0 | Passed. |
| `2026-12-17T06-30-53-248Z-cdb-dashboard-68e7d2e3` | Edge, affected cases, repeat 3 | 9 | 0 | 0 | Passed. |
| `2026-12-17T06-31-32-556Z-cdb-dashboard-3e3baf1d` | Edge, affected cases, repeat 4 | 9 | 0 | 0 | Passed. |
| `2026-12-17T06-32-19-080Z-cdb-dashboard-ae6e07c1` | Edge, affected cases, repeat 5 | 9 | 0 | 0 | Passed. |
| `2026-12-17T06-33-00-954Z-cdb-dashboard-dd7252a3` | Full Dashboard suite: Chromium, Chrome, Edge, Firefox, WebKit | 60 | 0 | 0 | 12 passed in each browser. |

An earlier sandbox-only attempt (`2026-12-17T06-28-49-148Z-cdb-dashboard-a2663e54`) could not launch Edge (`SIGABRT`) and produced nine environment-blocked attempts. It is preserved in the project results, excluded from the application-result totals and standalone HTML, and was followed by authorized execution outside the sandbox.

The final six successful executions contain **105 passes, 0 failures, and 0 skips**: five consecutive nine-case Edge runs plus the 60-case full suite. The standalone report also includes the two earlier diagnostic runs, so its historical combined counts are 120 passed and 6 failed. The approved plan's CDB-DASH-13 remains blocked for populated-outbox data and aggregation rules across the five desktop projects. No confirmed application defect was found.

## API and UI validations retained

- Login `POST /api/session/login` and Dashboard document checks return HTTP 200.
- CDB-DASH-04 checks `GET /api/contacts`, `GET /api/templates`, and `GET /api/mail/outbox` HTTP 200 and compares contact total, template array length, and empty-outbox card values with the same Dashboard load.
- CDB-DASH-05–08 check an HTTP 200 outbox response and its array body before exercising activity ranges, daily bars, search, status, and reset.
- CDB-DASH-09 checks `GET /api/sender` HTTP 200 and the configured-state UI; CDB-DASH-10 checks `GET /api/templates` HTTP 200 and recent-template links. CDB-DASH-12 checks `GET /api/session`, contacts, templates, outbox, and sender statuses plus browser diagnostics.
- Last 7 days shows seven accessible daily bars; Last 30 days shows 30; returning to Last 7 days restores seven. The pressed states, descriptions, and empty-chart counts remain asserted.

## Report and limitations

The [self-contained HTML report](../../../test-results/cdb-dashboard-race-fix-2026-12-17.html) includes every case from the eight selected JSON runs, browser projects, statuses, error details, and six embedded execution screenshots. It adds five blocked CDB-DASH-13 browser records from the approved plan. The report has no external assets. Original JSON, Playwright HTML, and screenshots remain under their run directories; no separate report asset was generated.

Populated-send rows, aggregates, sorting, and filtering remain untested because the outbox was empty and their rules were not confirmed. No database validation was performed.
