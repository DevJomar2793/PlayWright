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
