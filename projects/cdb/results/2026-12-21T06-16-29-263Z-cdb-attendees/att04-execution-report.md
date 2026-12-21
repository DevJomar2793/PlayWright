# CDB-ATT-04 positive search execution

Run ID: `2026-12-21T06-16-29-263Z-cdb-attendees`. Environment: approved `https://cdb.dev.ckt.ph/`. Browser: Chromium desktop 1440×900; ATT-15 also sampled mobile viewport 390×844. One worker, zero retries; duration 91.7 seconds. Actual GET `/api/contacts` response used as the current authorized source. No mocks, record writes, traces, video or sensitive screenshots.

## Results

- Full approved read-only Attendees suite: **18 executed, 18 passed, 0 failed, 0 skipped, 0 flaky**.
- ATT-04: **10 executed, 10 passed**. Nine dynamically selected field-source cases each checked whole-field, partial, uppercase, lowercase, leading-space and trailing-space queries. One additional shared-query case required results spanning multiple UI pages. No attendee values or fixed row/page counts are built into assertions.
- ATT-04 source fields: first name, last name, full name, email, company, city, state, country, and tradeshow labels. Each fixture was selected from the actual contacts response by a term discriminating its field group from other groups.
- Every query reset search/filter/page state before action, applied the approved trim plus case-insensitive substring model, and compared all eight displayed data columns as a multiset across all result pages. The source record appeared in each result. Request/response listeners were attached before query actions and removed afterward; no search response was required. The bounded authentication POST was the only allowed non-read method; no unexpected write attempt was observed.

Blocked or not run: tags (no populated authorized fixture), locale/accent matching (no approved rule/fixture), multi-term matching (rule unconfirmed), and ID-level UI reconciliation (IDs not exposed in table). ATT-06/07/08/09 expanded expectations, ATT-12/13 permanent writes and ATT-16 role/error scenarios were **not run** in this update. ATT-11/15 retain partial coverage. These are plan-scope limitations, not failures or skipped Playwright cases. No records created or modified; cleanup not applicable.

Validation: TypeScript no-emit check passed, discovery found 18 tests, targeted ATT-04 field cases passed 9/9, targeted shared-query check passed 1/1, then the full suite passed 18/18. Evidence: [full Playwright JSON](results.json). Targeted run JSON: `../2026-12-21T06-13-46-965Z-cdb-attendees/results.json` and `../2026-12-21T06-16-14-835Z-cdb-attendees/results.json`. Discovery JSON `../2026-12-21T06-13-36-477Z-cdb-attendees/results.json` is not an execution result.

Commands: `./node_modules/.bin/tsc --noEmit --target es2022 --module nodenext --moduleResolution nodenext --esModuleInterop --skipLibCheck tests/cdb/attendees/attendees.spec.ts tests/cdb/attendees/playwright.config.ts`; `npm run test:cdb-attendees -- --list --project=chromium`; `npm run test:cdb-attendees -- --project=chromium --grep CDB-ATT-04`; `npm run test:cdb-attendees -- --project=chromium --grep 'CDB-ATT-04 shared query'`; `npm run test:cdb-attendees -- --project=chromium`.
