# CDB Attendees upload read-only implementation review — 2026-12-23

Scope: implement only the approved read-only portion of the [upload plan](../plan/attendees-upload-test-plan-2026-12-23.md) from [MCP evidence](../exploration/attendees-upload-exploration-2026-12-23.md). No automation test or import POST was executed in this implementation task. Existing tests and historical execution reports were preserved.

## Implemented

| Case | Coverage | Limit |
| --- | --- | --- |
| ATT-15-01 | Open import from Add attendee; verify one `.xlsx,.csv` file input, single selection, template link, Back, Close and `/contacts` route. | UI interaction only; no file selected. |
| ATT-15-02 | Verify actual authenticated GET template path, HTTP 200, Excel MIME/disposition and nonempty workbook body. | Template cells/header schema unconfirmed. |
| ATT-15-03 | Programmatically supply a synthetic unsupported `.txt` file; check observed validation and retry control. | Does not test the operating-system file picker. An empty `.csv` may start preview POST and remains blocked. |
| ATT-15-09 | Back/Close without commit; fresh authenticated contacts GET before/after with count, unique-ID and full-record equality in memory. | No form-reset rule or commit result asserted. Concurrent external changes would require investigation. |

The upload cases are now consolidated in [attendees.spec.ts](../../../tests/cdb/attendees/attendees.spec.ts), using its browser non-read route guard, sanitized request/response/console/network monitoring, and page closure before failure artifacts. Direct API reads use GET only. Browser and direct API evidence are separate. Assertions report booleans and counts, not names, emails, tokens or workbook contents. The five browser projects, one worker, zero retries, `@write` exclusion and privacy artifact settings remain unchanged.

## Verification and blockers

TypeScript compilation passed. `npm run test:cdb-attendees -- --list` found 140 tests in one file, including four upload cases per browser. `git diff --check` passed. These checks did not run the application tests; all 20 upload browser cases are **not run**.

ATT-15-04 through ATT-15-08 remain **blocked** pending approved preview/commit requirements and separate bounded POST authorization. The empty-file branch of ATT-15-03, template header/schema validation, and exact reset behavior of ATT-15-09 also remain blocked. No mocked response was used to claim an actual API contract. The prior guard-aborted preview attempt is exploration evidence only, not an actual backend rejection.

The subsequent [static script review](attendees-upload-script-review-2026-12-23.md) found missing request/dialog listeners, delayed stop on an unexpected write attempt, and property-order sensitivity in the full-record comparison. The consolidation addressed these findings by using the main suite's request listener and guard, adding sanitized browser-dialog monitoring, checking the write counter immediately after file selection, and comparing canonicalized full-record multisets. No upload test has run.

The later approved [five-browser execution](attendees-read-only-140-five-browser-2026-12-23.md) passed all 20 upload cases and all 140 consolidated read-only Attendees cases. The prior “not run” statements above describe the implementation stage and are retained as historical context. Actual preview/import POST cases remain blocked.
