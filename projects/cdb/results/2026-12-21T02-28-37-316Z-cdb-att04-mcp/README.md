# CDB-ATT-04 positive-search MCP evidence

Exploration only; no generated/executed automation test scripts. User authenticated the MCP session manually. Chromium, 1440×900. No mocks or database access. Runtime duration was not instrumented; these are not test-runner results.

- `positive-search-evidence.json`: 54 dynamic query observations (nine field sources × six variants), per-query request/response windows, actual read response metadata, baseline reconciliation, error counts and limitations.
- `contacts-response-sanitized.json`: actual source response shape with all attendee values, IDs and fixture labels redacted. Evidence aliases are local sequence positions, not application IDs. Displayed values were compared privately before redaction.
- Screenshots: `projects/cdb/screen_shots/2026-12-21T02-28-37-316Z-cdb-att04-mcp/company-positive-page1-masked.png` and `company-positive-page2-masked.png`. Complete table bodies were masked before capture. These prove safe capture/layout only, not attendee-value correctness.

All 54 comparison windows recorded zero requests/responses. The actual data read was GET `/api/contacts` with no query parameters/body, HTTP 200; no dedicated search API was observed. All displayed-value/multiplicity comparisons agreed with a candidate trimmed case-insensitive substring model over the loaded source response. The model is an observational hypothesis awaiting product approval, not an independent backend search oracle.

Baseline: 69 table rows across nine pages versus 69 API records, zero unmatched/missing displayed-value records. UI record IDs were not exposed; ID-level identity and database state were not verified. Tags had no populated fixture. Exact-equality versus substring requirements, locale/accent behavior and multi-term rules remain unresolved.

Safety: zero blocked unauthorized write attempts, zero created/modified records; no cleanup required. Zero console errors at the capture checkpoint and zero uncaught page errors; nine console warnings counted but not classified/retained. Search/filter/page reset after exploration. Tracked temporary listeners/routes removed and private contact caches cleared. No credentials, tokens, raw queries or auth state retained.

See the updated existing report at `projects/cdb/exploration/attendees-search-exploration-20261221.md` and plans at `projects/cdb/plan/attendees-test-plan-20261221.md` / `attendees-search-test-plan-20261221.md`. New assertions await confirmation and approval.
