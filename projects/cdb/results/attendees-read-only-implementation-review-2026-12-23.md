# CDB Attendees read-only implementation review — 2026-12-23

Scope: approved read-only subset of the [overview plan](../plan/attendees-overview-test-plan-2026-12-23.md). No automated test or attendee write was executed in this implementation task.

Implementation:

- `tests/cdb/attendees/attendees.spec.ts`: API baseline, UI structure/data, source-derived search input, generated search boundaries, Tradeshow control, First name sort indicator, pagination, and native form/Cancel checks.
- `tests/cdb/attendees/playwright.config.ts`: five desktop browser projects, one worker, zero retries, built-in list/HTML reporters, `@write` exclusion. Sensitive traces, videos, and automatic screenshots are disabled because attendee rows contain personal data.
- Global setup authenticates through the browser with a strict one-login POST route guard only when `CDB_AUTH_POST_BUDGET=1` is explicitly configured for that execution. It writes temporary storage state under ignored `test-results/`; teardown deletes it. Each test blocks all non-read requests before interaction.
- `npm run test:cdb-attendees` selects this suite. `.env.example` documents the target and bounded auth gate without secrets.

Coverage status: read-only cases implemented; full search matching, combination semantics, sort comparison, pagination reset rules, responsive viewports, and ID-level UI mapping remain blocked pending requirement/evidence confirmation. ATT-12/ATT-13 attendee POST scenarios remain blocked without an approved write budget. ATT-14 needs a verified QA-owned fixture.

Verification: `tsc --noEmit --target es2022 --module nodenext --moduleResolution nodenext --types node --skipLibCheck --esModuleInterop tests/cdb/attendees/*.ts` passed. `npm run test:cdb-attendees -- --list` discovered 24 cases per browser, 120 total, across Chromium, Chrome, Edge, Firefox, and WebKit. These checks do not establish application pass status. No Save, Edit, import, send, or attendee POST occurred; all 120 cases remain **not run**.

## Privacy review follow-up

Eight-column row comparisons now use exact in-memory multiset counts and assert only `{missing, unexpected}`. Missing, extra, changed, and repeated rows still fail without printing row values. Console and network failures use allowlisted route categories, browser/source coordinates, known error codes, and message fingerprints; raw messages and unknown paths are not included. Source-derived Tradeshow values are checked as booleans rather than expected strings. The test page is closed in teardown before Playwright's failure snapshot, and the suite keeps traces, videos, and automatic screenshots off.

Offline validation used synthetic strings only. A direct comparator check confirmed exact multiplicity and failed assertions for missing, extra, and changed rows, without the synthetic row appearing in assertion errors. Two intentionally failing local Playwright checks confirmed that primitive count/boolean assertions fail and that their generated error-context artifacts contain no synthetic private page text. This validates representative failure paths; the live Attendees tests remain not run.

## Unfiltered pagination reliability revision

MCP investigation found that the heading can appear before the table data, and verified a numeric footer range and numbered last-page control. The shared row collector now waits for first-page data readiness; calculates expected pages from the verified contacts total and observed page size; compares this with the UI's last numbered page; and waits for current page, footer range, total and row count before reading each page. ATT-09 additionally checks Previous, the last numbered page and Page 1 navigation, with condition-based eight-column multiset checks against the corresponding previously captured pages. It retains the exact complete-dataset multiset comparison with sanitized mismatch counts. See [pagination evidence](../exploration/attendees-pagination-settling-2026-12-23.md).

Coverage status: unfiltered pagination boundary/navigation checks are **implemented, not executed**. Search result accuracy, combined filtering, filtered pagination, pagination reset rules, exact sort comparison, responsive viewports, and UI-to-API ID mapping remain **blocked or unimplemented** as specified in the [plan](../plan/attendees-overview-test-plan-2026-12-23.md). No filtered result behavior was promoted to an approved assertion. The earlier execution and review history above remains unchanged.

### Static review of the revised pagination script

Reviewed the generated helper and ATT-09 assertions against the approved unfiltered boundary plan. The first-page wait uses live footer/current-page/row signals, and page count comes independently from the UI's last numbered page. Each Next transition checks the numeric range and row count before collection; the full eight-column multiset still checks source accuracy. Previous and numbered-page revisits compare all eight displayed columns with their captured page using sanitized mismatch counts. No fixed page size, API ordering rule, or filtered reset assumption was introduced. All browser projects discover the same case. **Review outcome: aligned with the approved unfiltered scope; ready for a separately authorized targeted read-only execution, not yet passed.**

Residual limits: the footer and table are read in separate snapshots after the settled-state condition; a concurrent dataset change could cause a mismatch requiring read-only investigation. Visually identical rows cannot be reconciled by ID. An empty source dataset skips ATT-09 with a blocker reason. Functional search accuracy, combined filtering and filtered pagination remain blocked pending approved expected rules. This static review did not execute the test or send an attendee request.

## Subsequent execution

The later approved [five-browser run](attendees-read-only-five-browser-2026-12-23.md) produced 108 passed, 7 failed and 5 skipped cases. ATT-09 passed in every browser. Failures were unclassified GET cancellations in ATT-08/ATT-11; country-input cases skipped for unavailable fixtures. The earlier static-review statement above describes its own point in time and is preserved as historical evidence.

The subsequent [cancellation investigation and targeted rerun](attendees-cancellation-fix-2026-12-23.md) removed unnecessary same-path reloads from ATT-08 and ATT-11 without relaxing the network monitor. Both affected cases passed in all five browsers (10/10 targeted checks). The original full-suite result remains historical; a complete suite rerun has not occurred after this fix.

## Country input fixture revision

The ATT-04 Country interaction previously applied the shared three-character fixture threshold to a field whose approved maximum is two characters. The revised case generates a deterministic two-letter ASCII value from the run ID, checks input retention and Clear, and no longer depends on a source record with an impossible three-character value. ATT-11 now uses the same generated format to test normal two-letter typing and a third keystroke against the declared `maxlength=2`, while preserving the existing pattern, Cancel and fresh-read integrity assertions. [MCP evidence](../exploration/attendees-country-input-2026-12-23.md) observed two retained letters and no write attempt. Functional country search matching and backend validation remain blocked. The five historical skips are not rewritten as passes; revised automation has not been executed.
