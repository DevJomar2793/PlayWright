# CDB Attendees upload script review — 2026-12-23

Historical static review of the initial upload implementation, now consolidated in [attendees.spec.ts](../../../tests/cdb/attendees/attendees.spec.ts), against the approved read-only [upload plan](../plan/attendees-upload-test-plan-2026-12-23.md). No browser test, file upload POST, or import was executed during this review.

## Plan alignment

- ATT-15-01 covers import-view opening, single `.xlsx,.csv` file input, Back, Close and route retention.
- ATT-15-02 uses an authenticated direct GET and validates the observed template endpoint, HTTP 200, Excel MIME/disposition and nonempty body. Workbook columns remain blocked.
- ATT-15-03 uses an unsupported synthetic `.txt` selection and checks the observed UI validation; no valid CSV is selected. The non-read route guard aborts an unexpected POST.
- ATT-15-09 compares fresh contacts reads by record count, unique IDs and full records in memory without printing attendee values. Preview, commit, boundary and duplicate cases remain absent and blocked as planned.
- The approved Staging URL check, one-worker/zero-retry config, `@write` exclusion, five browser projects and privacy artifact settings remain. TypeScript passed; discovery found 140 Attendees cases, including four upload cases per browser. These are **not** live pass results.

## Findings before execution

1. **P1 — Required request and dialog listeners are missing.** The plan calls for request, response, console, dialog and network-failure listeners before interactions. The spec installs response, console and `requestfailed` listeners plus a route guard, but no `page.on('request')` or `page.on('dialog')` handler (lines 34–69). The guard protects writes, yet read-request and unexpected JavaScript-dialog evidence is incomplete. Add sanitized listeners with teardown before executing these cases.
2. **P2 — Unexpected writes are reported only at teardown.** The route guard aborts non-read requests immediately, but a file-selection test can continue waiting for UI feedback after an attempted POST (lines 43–48, 71–86, 153–162). The plan says to stop on an attempted write. Check the guard counter immediately after file selection and fail before dependent assertions; retain the final teardown assertion.
3. **P2 — Full-record equality is sensitive to JSON property order.** ATT-15-09 sorts records by ID but serializes objects in response property order (lines 170–174). Equivalent records with different key order would fail. Compare normalized field values by ID in memory and report only mismatch counts. Keep the existing record-count and unique-ID checks.

Review outcome: **partially aligned; address the three automation findings before targeted execution**. No approved business assertion needs removal. Actual preview POST responses, import persistence, template schema, empty-file handling and import-specific rules remain blocked pending separate requirements and authorization. Historical Attendees results are unchanged.

Follow-up: the later consolidation into `attendees.spec.ts` addressed the three findings. The original review outcome above is preserved as historical context; the consolidated cases remain not run.
