# CDB Attendees cross-browser discovery — 2026-12-22

Scope: configuration and safe skip verification only. No Chromium write case or attendee POST was run. The default npm handler remained `playwright test --config=tests/cdb/attendees/playwright.config.ts`.

| Browser project | Before | After | Write cases discovered |
| --- | ---: | ---: | ---: |
| Chromium | 56 | 56 | 9 |
| Chrome | 47 | 56 | 9, skipped at runtime |
| Edge | 47 | 56 | 9, skipped at runtime |
| Firefox | 47 | 56 | 9, skipped at runtime |
| WebKit | 47 | 56 | 9, skipped at runtime |

The nine cases were CDB-ATT-12 Save and the eight CDB-ATT-13-04 scenarios: empty First Name, empty Email, invalid email format, invalid Country format, First Name above 100 characters, missing First Name JSON property, numeric First Name type, and completely identical attendee information. Project-level `grepInvert: /@write/` caused the discrepancy. The tests now remain discoverable and use a pre-test skip in non-Chromium projects. The Chromium-only write gates, one plus eight separate contacts POST limits, one worker, zero retries and CI exclusion remain.

Verification: TypeScript passed; `npm run test:cdb-attendees -- --list` reported 280 discovered cases, 56 per browser. Targeted Chrome ATT-12 and ATT-13-04 executions each reported Skipped before browser or attendee requests. Historical execution results were not edited. The latest [standard Playwright HTML report](../../../test-results/html-report/index.html) reflects only the most recent targeted skip run and may be replaced by a later run.
