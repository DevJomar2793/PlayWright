# CDB-COM-05 — failed-test investigation and automation correction

Current disposition: **CDB-COM-05-D01 closed as superseded by the approved search reset-and-restoration requirement.** The failure evidence below is preserved as historical execution evidence; the revised automation has not been executed.

Date: 2026-12-28. Environment: approved CDB Staging account. All Companies feature actions were read-only under the route guard. Each focused run used one worker, Chromium, zero retries, and the configured one-login POST gate. No company create, edit, delete, or upload was attempted. Raw company names, IDs, query text, and logos were not logged in this report.

## Evidence and classification

The pre-existing five-browser run `f20acf97-7526-4ddc-8160-5e86cf865f0c` recorded five failed CDB-COM-05 cases in `.last-run.json` (Chromium, Chrome, Edge, Firefox, WebKit). Its per-browser error contexts are preserved. The independent [MCP investigation](companies-com05-mcp-investigation-2026-12-28.md) showed Page 2 reset to Page 1 on search entry/change even though each filtered result set still had a valid Page 2; clearing from Page 2 retained Page 2.

A focused read-only Chromium run of the original automation, `97c849e9-5e28-46f9-abbe-979f0577819b`, failed with **expected Page 2, received Page 1**. The test also reported missing/extra Page 2 records because it compared the UI's actual Page 1 cards to the expected Page 2 slice. Those secondary card-count failures were misleading: MCP had already shown the cards matched the API slice for the page actually displayed.

The automation was corrected to compare displayed cards and order with the API-derived slice for the **actual active page**, while independently asserting that the active page and range remain Page 2. The approved retention expectation was not changed. A single focused Chromium rerun, `7d59cba8-d750-40b1-965e-1a30df0d1467`, still **failed**: entry and change produced Page 1 and range 1–9 where Page 2 and the filtered remainder were expected. The misleading missing/extra-record assertions no longer appeared. This separates correct data rendering from incorrect page selection.

Historical classification at the time: **CDB-COM-05-D01 was a potential application defect, priority P1, under the former Page 2 retention requirement.** The automation diagnostic was a separate test-reporting defect and was fixed. The historical failed result is preserved; the later approved reset-and-restoration rule supersedes that expectation.

## Validation and privacy

TypeScript compilation passed for `companies.spec.ts`, its config, and the shared authentication setup. Discovery found 100 tests, 20 per configured browser. `git diff --check` passed. The latest focused run was one failed read-only test with zero retries. Its error context did not contain a page/DOM snapshot, password pattern, or email pattern in a local artifact check; trace, screenshot, and video capture are disabled for this suite. Historical results were not rewritten. No broader suite rerun was needed to distinguish the diagnostic issue from the approved behavior failure.

## Latest failure review and MCP confirmation — 2026-12-28

The newer saved run `47081744-cb8e-49ba-908d-4dd27beb2117` retains **failed** CDB-COM-05 results in Chromium, Chrome, Edge, Firefox, and WebKit. Each browser's error context reports the same six Page 2 indicator/range assertions for search entry and change (expected Page 2 and its range; received Page 1 and range 1–9). None reports a missing, extra, or out-of-order card assertion. This matches CDB-COM-05-D01, not a new defect or a card comparison failure. These are saved automation results; no automation test was rerun during this review.

An additional authenticated, read-only Playwright MCP check retrieved an actual `GET /api/companies` HTTP 200 response with 12 records. The observed page size was nine. Two distinct queries derived in memory from that response each produced 10 matching records, so Page 2 was valid for both. Raw names, IDs, queries, response bodies, and card text were not retained in this report. After selecting Page 2:

| Action | Approved Page 2 result | MCP result | Card comparison |
| --- | --- | --- | --- |
| Enter first query | Page 2, range 10–10, one card | Page 1, range 1–9, nine cards | Exact ordered API slice for displayed Page 1 |
| Restore Page 2; change to distinct query | Page 2, range 10–10, one card | Page 1, range 1–9, nine cards | Exact ordered API slice for displayed Page 1 |
| Restore Page 2; clear query | Page 2, range 10–12, three cards | Page 2, range 10–12, three cards | Exact ordered API slice for Page 2 |

The MCP session used the approved account and one authentication POST; a guard blocked non-read application requests after authentication. The Companies actions and direct API baseline were reads. The first MCP probe timed out because its exploratory footer parser was incorrect; a corrected, condition-based probe produced the results above. This probe error did not affect the saved Playwright test or its assertions. No company write or automation suite was executed.

At this investigation's original conclusion, CDB-COM-05-D01 was open for developer review. The later approved requirement closed it as a requirement change. The saved failed status remains historical; the former invalid-retained-page fallback question is superseded by reset-to-Page-1 search behavior.

## Revised requirement and disposition — 2026-12-28

The user confirmed that entering or changing a search keyword resets results to Page 1, matching results over nine records expose further pages, and clearing search restores the directory page selected before search. This replaces the former Page 2 retention expectation. A fresh read-only MCP check used an actual `GET /api/companies` HTTP 200 baseline of 12 records, a 10-match multi-page query, a one-match query, and a no-match query, all generated from or checked against authorized API data. Starting from directory Pages 1 and 2, entry/change reset to Page 1, filtered Page 2 was navigable with the correct 10–10 range, and clear restored the original directory page. All displayed card slices matched API order; zero-result search showed no cards or pagination buttons. Page 3+ restoration was unavailable with this dataset. No company write or automation test was run for this revision.

**Disposition: CDB-COM-05-D01 closed as superseded by the revised business requirement.** Historical five-browser failures are unchanged and must not be reported as results of the revised test. The revised script awaits review and approved execution.
