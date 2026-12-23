# CDB Attendees script review — 2026-12-23

Scope: compare `tests/cdb/attendees/attendees.spec.ts` and its setup/configuration with the approved read-only expectations and the revised [test plan](../plan/attendees-overview-test-plan-2026-12-23.md). This is a static review and offline validation, not application test execution. No attendee request was sent.

## Verification

- TypeScript compilation passed with `tsc --noEmit` for the Attendees TypeScript files.
- `npm run test:cdb-attendees -- --list` discovered 120 tests: 24 in each of Chromium, Chrome, Edge, Firefox, and WebKit. Discovery did not run global setup or tests.
- No script or application code was changed during this review.

## Plan alignment

| Area | Review result |
| --- | --- |
| Approved read-only access and API baseline | Implemented: unauthorized redirect; browser GET and independent authenticated GET `/api/contacts`, HTTP 200, expected top-level keys, total count, nonempty unique IDs and contact field types. |
| Unfiltered list accuracy | Implemented: all eight displayed data fields are compared across pages as an exact multiset. Assertion output contains mismatch counts, not row contents. |
| Search and Tradeshow UI interaction | Implemented: source-derived input retention/Clear, enabled options, selected value and approved URL behavior. These are **not** functional result checks. |
| Sort and pagination | Approved indicator cycle and unfiltered record preservation are implemented. Exact sort order and filtered pagination are not implemented. |
| Add form | Approved declared attributes, native validity flags and Cancel are implemented; no valid submission occurs. |
| Safety and privacy | Browser non-read requests are blocked; setup limits login POST to one when separately authorized. `@write` is excluded, and screenshot/trace/video capture is disabled for attendee data. API/UI row strings stay in memory; failure assertions use counts/booleans. |

## Findings and coverage gaps

1. **P1 — Functional result checks remain blocked by unapproved rules.** ATT-04 currently verifies input/Clear only (lines 313–334); ATT-07 verifies option/URL state only (370–389). ATT-09 only reconciles the unfiltered dataset (411–419). The newly planned ATT-04-F01/F02, ATT-07-F01/F02, ATT-09-F01/F02/F03, and ATT-02-F02 cases are not present. Do not report them as passed or implemented.
2. **P2 — Page collection can read a stale table during transitions.** `collectAllRows` waits for the current-page indicator after Next, then reads rows immediately (114–131). The MCP follow-up saw a transient count after clearing search before the table settled. New functional tests need a bounded table-state condition tied to the selected query/filter/page, without assuming the hypothesized expected count to make an incorrect result look settled.
3. **P2 — Pagination assertion is partly self-referential.** The total page count is computed from first-page row count and total, then compared to the same expression (411–418). It does not independently inspect page metadata, numbered navigation, Previous from later pages, exact last-page remainder, or filtered boundaries. Existing multiset comparison still checks the complete unfiltered rows.
4. **P2 — Empty dataset and missing fixtures need explicit outcomes.** ATT-02 skips the row/empty-state comparison when contacts is empty (303–309). ATT-04 and ATT-08 use runtime `test.skip` for missing data (324, 393); the report should label these as blocked prerequisites rather than functional passes. The plan's no-match and single-page UI behavior has no automated assertion.
5. **P2 — API/UI baseline can change between reads.** `openContacts` verifies a browser GET, then reads the data using a separate direct GET (78–111). This correctly avoids navigation-dependent response-body errors, but concurrent dataset changes could make the table and direct baseline differ. A future functional check should record both read times/counts and classify concurrent changes separately before attributing mismatches to filtering.
6. **P2 — Responsive coverage is absent.** All five projects use the same 1440×900 viewport. The plan leaves responsive viewport requirements open; do not claim responsive coverage.

No approved assertion needs removal. Search rules, Tradeshow mapping/combination, pagination reset policy, locale-sensitive sort order, stable UI row IDs, and backend/write scenarios remain blocked as stated in the plan. Proposed functional assertions require plan approval before implementation or execution.
