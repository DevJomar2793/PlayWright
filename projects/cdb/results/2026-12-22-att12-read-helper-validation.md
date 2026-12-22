# CDB-ATT-12 contacts read helper validation — 2026-12-22

- Run ID: `2026-12-22T08-29-36-428Z-f96f0829-1ad7-407a-b2da-9f53cf0aba54-cdb-attendees`.
- Command: `npm run test:cdb-attendees -- --project=chromium --grep='CDB-ATT-12 read-only contacts baseline prerequisite' --workers=1 --retries=0`.
- Result: **1 passed**, Chromium, 3.0 seconds for the test; zero retries. The targeted read-only check performed three authenticated GET `/api/contacts` baseline reads. Each returned HTTP 200 with parseable JSON, the expected top-level keys, `total` equal to the contacts array length, and present unique contact IDs. Browser Attendees GET status was checked separately. Raw attendee values and IDs were not saved in this document.
- The first sandboxed attempt failed before browser launch due to macOS Chromium process permission. The same read-only command passed with browser launch permission; that environment failure was not an application or helper failure.
- No Save test, contacts POST, attendee edit, or deletion was executed. A bounded authentication POST was used by the approved read-only account setup.
- [Playwright HTML report](../../../test-results/html-report/index.html) uses the standard reporter and may be replaced by a later run.

The `loaded()` helper now waits for Attendees UI navigation and browser GET status, then parses a separate authenticated APIRequestContext GET response. ATT-14 reload verification uses the same separation. The earlier `response.json()` protocol error came from trying to consume a navigation-linked browser response body; this validation confirms the corrected baseline path, not the unexecuted Save operation.
