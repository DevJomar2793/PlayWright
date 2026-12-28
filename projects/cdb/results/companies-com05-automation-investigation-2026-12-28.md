# CDB-COM-05 — failed-test investigation and automation correction

Date: 2026-12-28. Environment: approved CDB Staging account. All Companies feature actions were read-only under the route guard. Each focused run used one worker, Chromium, zero retries, and the configured one-login POST gate. No company create, edit, delete, or upload was attempted. Raw company names, IDs, query text, and logos were not logged in this report.

## Evidence and classification

The pre-existing five-browser run `f20acf97-7526-4ddc-8160-5e86cf865f0c` recorded five failed CDB-COM-05 cases in `.last-run.json` (Chromium, Chrome, Edge, Firefox, WebKit). Its per-browser error contexts are preserved. The independent [MCP investigation](companies-com05-mcp-investigation-2026-12-28.md) showed Page 2 reset to Page 1 on search entry/change even though each filtered result set still had a valid Page 2; clearing from Page 2 retained Page 2.

A focused read-only Chromium run of the original automation, `97c849e9-5e28-46f9-abbe-979f0577819b`, failed with **expected Page 2, received Page 1**. The test also reported missing/extra Page 2 records because it compared the UI's actual Page 1 cards to the expected Page 2 slice. Those secondary card-count failures were misleading: MCP had already shown the cards matched the API slice for the page actually displayed.

The automation was corrected to compare displayed cards and order with the API-derived slice for the **actual active page**, while independently asserting that the active page and range remain Page 2. The approved retention expectation was not changed. A single focused Chromium rerun, `7d59cba8-d750-40b1-965e-1a30df0d1467`, still **failed**: entry and change produced Page 1 and range 1–9 where Page 2 and the filtered remainder were expected. The misleading missing/extra-record assertions no longer appeared. This separates correct data rendering from incorrect page selection.

Classification: **CDB-COM-05-D01 remains a potential application defect, priority P1.** The automation diagnostic was a separate test-reporting defect and is fixed. Do not change the Page 2 expectation or mark the case passed to match current UI behavior. The invalid-page-after-filter scenario remains blocked pending an approved fallback rule.

## Validation and privacy

TypeScript compilation passed for `companies.spec.ts`, its config, and the shared authentication setup. Discovery found 100 tests, 20 per configured browser. `git diff --check` passed. The latest focused run was one failed read-only test with zero retries. Its error context did not contain a page/DOM snapshot, password pattern, or email pattern in a local artifact check; trace, screenshot, and video capture are disabled for this suite. Historical results were not rewritten. No broader suite rerun was needed to distinguish the diagnostic issue from the approved behavior failure.
