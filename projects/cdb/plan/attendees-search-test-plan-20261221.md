# Attendees search follow-up plan — 2026-12-21

Status: updated after MCP positive-search exploration; proposed exploration-derived expectations; not approved for new test implementation. This supplements ATT-03/04/05/06/07/09/15 without replacing their IDs or the existing approved read-only scope. No record writes, mocked responses or test-runner execution in this exploration.

Prerequisites for every case: approved target in CDB_BASE_URL; credentials in environment; Chromium; isolated browser page, authorized read-only fixture; actual GET contacts response consumed before navigation. Permit one authentication POST per bounded context and block all subsequent non-read methods. Keep fixture values in memory and omit contact values from evidence. Desktop 1440×900; mobile 390×844 where indicated. No dependency on fixed fixture counts. Confirm product expectations before implementation. No database verification.

## CDB-ATT-04-S01 — Searchable fields and partial text

Priority: P1. Status: updated proposed expectations; approval required before automation. Evidence: [MCP ATT-04 exploration](../exploration/attendees-search-exploration-20261221.md#cdb-att-04--playwright-mcp-positive-search-validation).

Prerequisites: authenticated MCP context on the approved target; actual GET /api/contacts response consumed before navigation; active read-only request guard; privacy-safe response/request/error listeners registered before search. Missing authentication or field fixtures are blockers, not skipped/passing results.

Data: dynamically select existing authorized records for first/last/full name, email, company, city, state, country and individual tradeshow labels. Do not hardcode attendee values or expected counts. Prefer field-discriminating fixtures (term absent from other field groups in at least one record). Select an additional shared term yielding multiple records from the current dataset. Keep names/emails/IDs/queries in memory; store non-sensitive run ID and selection method, not raw values. Tags require a populated fixture and remain blocked.

Steps:

1. Capture the actual contacts request method, host/path, parameter names, HTTP status and sanitized schema/body. Record contacts/total and fixture availability.
2. Reset search, tradeshow and current page. Reconcile the complete unfiltered table with the source API across all pages, preserving duplicate-looking rows.
3. For each available field source, enter its complete field value; inspect whether results implement whole-value equality or broader substring matching without assuming either rule.
4. Repeat independently with a genuine substring, uppercase, lowercase, two leading spaces and two trailing spaces. Ensure case variants actually differ where applicable. Compare complete result sets, not just counts or selected-fixture inclusion.
5. Exercise shared terms with multiple records, traversing every result page and checking page boundaries/current-page transitions.
6. Register network response listeners before each action. Record query-triggered requests and parameters only if observed; never invent a search endpoint or wait unconditionally for a nonexistent response.
7. Privately derive candidate matches from the source response and compare all eight table data columns, tradeshow lists and multiplicities with the complete displayed results. Treat the filtering model as observational until approved.
8. Capture sanitized record-shape evidence, mismatch counts and relevant error messages; mask attendee data before screenshots. Reset state and remove temporary listeners/routes after exploration.

Expected results — **all proposed, pending product confirmation**:

| Branch | Requirement to confirm | MCP observation informing the proposal |
| --- | --- | --- |
| Supported fields | Name forms, email, company, city/state/country and tradeshow labels | Positive discriminating fixtures found for each field group |
| Complete field input | Exact-equality mode versus global substring search | Complete input can return rows matching other fields |
| Partial input | Whether literal substring matching is intended | Partial queries included selected fixtures and multiple records |
| Upper/lowercase | Case-insensitive behavior and locale rules | Both matched original-value result sets for all sampled sources |
| Leading/trailing spaces | Whether surrounding spaces are ignored | Each padding direction matched original-value result sets |
| Multiple results | Complete matching set, multiplicity and page behavior | All result pages reconciled with candidate-filtered source data |

API/evidence: Observed source endpoint GET https://cdb.dev.ckt.ph/api/contacts; no query parameters or body; HTTP 200; top-level contacts/total/companies/tags/tradeshows/source and documented contact schema. No dedicated search endpoint or query-triggered traffic in the 54 observed MCP search windows. Identify changes through observation, not assumptions. HTTP 200 alone is insufficient: reconcile record fields/counts/multiplicity and UI feedback. No direct database verification or independent server search oracle exists.

Completion/reporting: Distinguish exploratory comparisons from executed test cases. Latest evidence contains 54 comparisons, zero model/UI mismatches, no console/page errors and no writes. Nine console warnings were counted but not classified. UI record IDs are not exposed; do not claim ID-level identity. Preserve blocked branches for tags, locale/accent/multi-term rules and unapproved expectations. All new test assertions remain unimplemented pending approval.

Write risk: None intended; allow only a bounded same-origin login POST when authentication is needed, then block non-read requests and stop on any unexpected attempt. No create/edit/delete/import/email actions or direct API writes.

## CDB-ATT-06-S02 — Case, whitespace and empty query

Latest plan of record: [CDB-ATT-06 in the main Attendees plan](attendees-test-plan-20261221.md#cdb-att-06--whitespace-and-boundary-search). The earlier proposed wording below is retained as historical planning context; the latest MCP exploration supplies the sampled behavior and blockers.

Priority: P1. Data: one populated name, its uppercase/lowercase variants, surrounding spaces, empty and whitespace-only strings.

Steps: Independently reset and search each variant; wait for stable table/page state; compare the entire result set privately with the exact-query or unfiltered baseline.

Expected result, pending confirmation: Confirm case folding, trimming, internal-whitespace and blank-query rules with the product owner. Do not infer locale/accent normalization from ASCII examples.

API/evidence: Capture whether new API requests occur and compare sanitized set-equality booleans. Write risk: none with requests guarded.

## CDB-ATT-05-S03 — No match and reset controls

Priority: P1. Data: reproducible marker `qa-no-match-search-20261221` and each actual tradeshow option.

Steps: Search marker; inspect empty heading/helper text; use Clear search and Clear filters separately with an active tradeshow; wait for stable selection/page/table; compare resulting records with baselines.

Expected result, pending confirmation: Confirm whether Clear search preserves the selected tradeshow and whether Clear filters resets both controls. Existing approved empty-state text assertions remain unchanged.

API/evidence: Sanitized control states and result-set comparisons; no actual record mutation.

## CDB-ATT-07-S04 — Positive combined search and tradeshow

Priority: P1. Data: all actual tradeshow options and a privately selected matching attendee per option.

Steps: Collect the selected-filter baseline; search a name from that baseline; traverse result pages; verify inclusion and whether every resulting row belongs to the selected filter.

Expected result, pending confirmation: Product owner must confirm intersection semantics and dynamic-option rules. No-match combinations alone do not establish positive intersection behavior.

API/evidence: Actual read response; fixture inclusion and subset booleans, no labels or raw rows retained. Write risk: none with requests guarded.

## CDB-ATT-09-S05 — Search across pagination

Priority: P1. Data: enough authorized contacts for multiple pages and a matching/no-match query.

Steps: Navigate to page 2; change the query; inspect current page and disabled boundaries; reset; collect all pages with stable waits and compare count/multiset privately with API mapping.

Expected result, pending confirmation: Confirm query-change/reset page behavior and page-size rules. Equal rendered row text does not prove duplicate IDs or a pagination defect.

API/evidence: Current-page transitions, API/UI mapping, sanitized counts only. Write risk: none.

## CDB-ATT-06-S06 — Unicode, punctuation and length samples

Priority: P2. Data: `測試🙂é`, `%_[].*?`, inert text `<b>qa-search-marker</b>`, and 1,024/4,096 repeated characters.

Steps: Reset per query; inspect retained input length, stable results/empty state, console/page errors and recovery with Clear filters.

Expected result, pending confirmation: Confirm allowed lengths, literal matching and any feedback requirement. No declared maxlength does not establish unlimited support. The inert text probe is not a security assessment.

API/evidence: Sanitized query categories, lengths, error counts and request metadata. Write risk: none.

## CDB-ATT-15-S07 — Keyboard, viewport, Enter and reload

Priority: P2. Data: synthetic no-match query; 1440×900 and 390×844 viewports.

Steps: Focus search, Tab to adjacent control, inspect accessible names and document overflow; press Enter; reload and inspect query/filter/page state and URL. Capture only safe control/empty-state crops.

Expected result, pending confirmation: Confirm keyboard model and persistence/URL requirements. Mobile viewport results do not establish real-device behavior or full accessibility compliance.

API/evidence: Sanitized focus destination, path-only navigation, stable control states and cropped screenshots. Write risk: none with guards; stop if an unexpected non-read request occurs.

### ATT-04 approval and execution update — 2026-12-21

The user approved the positive-search field, normalization and substring expectations for implementation. Ten ATT-04 read-only Chromium tests were implemented and passed: nine dynamic field-source cases with six query variants each and one multi-page shared-query case. See the [execution report](../results/2026-12-21T06-16-29-263Z-cdb-attendees/att04-execution-report.md). Earlier proposed-status wording in this document records the state before approval. Tags, locale/accent, multi-term rules and ID-level identity remain blocked; ATT-07 combination semantics are outside this ATT-04 approval.
