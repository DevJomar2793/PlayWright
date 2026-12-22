# CDB Attendees search exploration — 2026-12-21

## CDB-ATT-04 — Playwright MCP positive-search validation

Latest evidence run: `2026-12-21T02-28-37-316Z-cdb-att04-mcp`. This section supersedes the earlier local-browser positive-search limitations where explicitly resolved below. Earlier sections remain historical evidence. User authenticated the MCP browser manually after it reached login; credentials were not sent through tool arguments. Chromium, 1440×900. Exploration only: no test scripts generated, no Playwright Test execution and no new business expectations approved.

**Method and safeguards.** Request and response listeners were installed before navigation and every query window. Response bodies were consumed before further navigation. The guard allowed only read methods plus one same-origin authentication POST; after authentication, every non-read request was blocked. No blocked write attempt or record modification occurred. Inputs were selected dynamically from the actual authorized contacts response, not hardcoded examples. Raw records and queries stayed in MCP memory. Search/filter state was reset between cases, page transitions were checked, and table/page/query/filter state had to remain unchanged for 350ms within a bounded condition-based wait. This is a stability observation, not a measured application debounce time.

**Observed searchable data.** Name forms (first, last and full name), email, company, location (city, state and country) and tradeshow labels all supplied positive matches. For each field group, at least one returned fixture had a matching term absent from the other searchable groups, strengthening the evidence beyond simple fixture inclusion. This does not prove separate first-name/last-name indexes or exhaustively identify every internally supported field. Tags remain unverified: all 69 records had empty tag arrays.

| Dynamically selected query source | Whole-field value results | Partial-value results | Variants reconciled |
| --- | ---: | ---: | ---: |
| First name | 1 | 17 | 6 |
| Last name | 1 | 1 | 6 |
| Full name | 1 | 1 | 6 |
| Email | 1 | 2 | 6 |
| Company | 9 | 9 | 6 |
| City | 20 | 21 | 6 |
| State | 2 | 3 | 6 |
| Country | 17 | 69 | 6 |
| Tradeshow | 56 | 69 | 6 |

The six variants per source were whole-field input, partial input, uppercase, lowercase, two leading spaces and two trailing spaces. All 54 exploration comparisons included the selected fixture and reconciled with the candidate model described below. Uppercase, lowercase and independently padded queries returned the whole-field result set. Multiple matching records were collected across every result page, preserving multiplicity. Counts are run-specific observations, never fixed expected totals.

**Exact versus partial matching.** Entering a complete field value yielded positive matches; it did not establish an exact-equality mode. The observed sets matched a candidate model that trims the query, folds case and performs substring search across combined name, email, company, city, state, country and tradeshow strings. A city-derived query returned 20 rows although only two field-discriminating fixtures depended on the location group: matches in other fields are legitimate under this model. Product approval must determine whether this breadth is intended. Locale, accents, internal whitespace, token order and multiple-term rules remain unresolved.

**API contract and network observations.**

| Item | Actual evidence |
| --- | --- |
| Data endpoint | `https://cdb.dev.ckt.ph/api/contacts` |
| Method | GET |
| Query parameters / request body | None on the observed contacts request |
| HTTP status | 200 |
| Response top-level keys | contacts, total, companies, tags, tradeshows, source |
| Contact item keys | id, first_name, last_name, email, company, city, state, country, name, tradeshows, tags, color |
| Observed source data | 69 contact records, total 69; scalar strings plus tradeshow/tag arrays |
| Query-triggered requests/responses | Zero in each of the 54 bounded search windows |
| Dedicated search endpoint | Not observed; no search method, parameters or per-query response can be claimed |
| Business status | No search-specific business-status contract established; HTTP 200 alone is not the success oracle |

This supports browser-side filtering of previously loaded contacts for this session. It does not establish the architecture for every dataset/account or rule out background activity outside the observed windows. Navigation/session reads are distinct from query-triggered search traffic. No endpoint was invented or directly called to imitate server search; no mocks were used.

**API/UI data accuracy.** First reconcile all nine unfiltered UI pages with the actual response: 69 rows versus 69 records, zero missing or unmatched records when comparing all eight data columns as a multiset. Then privately apply the candidate filter to the same response and reconcile every UI result page for each query. All 54 comparisons had zero unmatched displayed rows and zero missing candidate records, including complete tradeshow-chip lists and duplicate-looking rows. Name extraction deliberately excludes avatar initials; tradeshow labels come from the DOM-inspected chip wrappers. The first exploratory extraction included initials and missed chip text; correcting the extraction resolved the apparent mismatch without altering application behavior.

The candidate filter is an **observational hypothesis, not an approved requirement or independent backend search oracle**. The table exposes no record IDs, so comparison proves displayed-value/multiplicity consistency, not ID-level identity or database correctness. Two visually identical baseline rows therefore remain distinguishable only by source-record multiplicity.

**Errors and evidence.** Zero console errors returned by MCP and zero uncaught page errors were captured. MCP counted nine warnings at the error-capture checkpoint; warning contents were not classified or retained, so no claim is made that warnings are absent. No application defect was confirmed. Evidence consists of actual reads and UI observations, not mocked or automated test results.

- [Per-query sanitized MCP evidence](../results/2026-12-21T02-28-37-316Z-cdb-att04-mcp/positive-search-evidence.json)
- [Sanitized contacts response](../results/2026-12-21T02-28-37-316Z-cdb-att04-mcp/contacts-response-sanitized.json): all attendee values, IDs and fixture labels redacted; record aliases are evidence-only positions.
- [Positive company results, page 1](../screen_shots/2026-12-21T02-28-37-316Z-cdb-att04-mcp/company-positive-page1-masked.png)
- [Positive company results, page 2](../screen_shots/2026-12-21T02-28-37-316Z-cdb-att04-mcp/company-positive-page2-masked.png)

Screenshots mask the complete table body before capture; they show headers/layout only and cannot independently demonstrate attendee-value accuracy or row counts. Sanitized JSON carries the comparison evidence. No traces, video, auth state or raw responses were retained.

**Remaining decisions and blockers.** Product owner: confirm supported fields, whole-value versus exact-equality semantics, substring behavior, case folding, leading/trailing-space normalization and result-set breadth. QA/data owner: provide a populated authorized tag fixture and Unicode/accent fixtures if those branches are required. ID-level identity remains blocked by the current UI representation. No confirmed defect or severity assignment is justified by the current evidence.

After capture, search and tradeshow were reset, temporary tracked listeners/routes were removed, and the private contact cache was cleared. Zero records created/modified; cleanup not required. [Updated follow-up plan](../plan/attendees-search-test-plan-20261221.md) remains proposed for changed ATT-04 expectations; no approval for automation is inferred from this exploration request.


Scope: read-only exploration of `/contacts` search, filter combinations, pagination interactions, keyboard focus and two viewport sizes. No new executable scripts, test-runner execution, record submissions or changes to existing tests. No Codegen reference. These are observations, not approved product requirements or formal passing regression results.

Run: `2026-12-21T02-12-32-570Z-attendees-search-exploration`. Target: `https://cdb.dev.ckt.ph`. Chromium; desktop 1440×900 and mobile viewport 390×844. Three bounded local authenticated contexts were used: initial inspection, preliminary follow-up and final stabilized investigation. Each allowed one login POST and blocked every other non-read request. All contexts closed. Zero blocked write attempts; zero records created/modified; no cleanup required.

MCP reconfirmed unauthenticated `/contacts` redirects to `/login`. MCP had no local credentials/filesystem access, so authenticated inspection used local Chromium with environment-backed credentials. No credentials, raw contact bodies, names, emails, IDs or fixture labels were retained. No database access or verification.

## Search controls and feedback

The search is a text input, accessible name `Search attendees`, placeholder `Search names, email, location, tradeshow…`. It is optional and has no declared HTML maxlength. A `Clear search` button is reachable with Tab after focusing a populated input. A separate `Filter by tradeshow` combobox had All tradeshows plus three fixture options.

A synthetic query `qa-no-match-search-20261221` produced zero rows and `No attendees found`. Initial approved exploration also established the helper text `Try another name, email, company, location, or tradeshow.` and `Clear filters`. Results updated without pressing Enter. Pressing Enter in the no-match state kept `/contacts` and the empty state.

## Fixture-derived searches

Each query below was derived privately from a populated API fixture. The corresponding fixture appeared in results. Counts describe this fixture only and must not become fixed assertions. Searching one field's value can match other fields; inclusion alone does not prove field-exclusive matching or exhaustively establish searchable-field implementation.

| Query source | Total displayed results across pages | Sample fixture included |
| --- | ---: | --- |
| First name | 1 | Yes |
| Last name | 1 | Yes |
| Full name | 1 | Yes |
| Email | 1 | Yes |
| Company | 9 | Yes |
| City | 20 | Yes |
| State | 2 | Yes |
| Country (two-character sample) | 17 | Yes |
| Tradeshow | 4 | Yes |
| Tags | Not exercised | No populated fixture |

For one name sample, exact, uppercase, lowercase and surrounding-space queries returned the same single row. A substring query and an email-domain query each returned 66 rows and included the source fixture. This supports case-insensitive and surrounding-whitespace-normalized matching for the sample; locale, accent folding, internal whitespace and multi-term AND/OR semantics remain unverified.

Empty and whitespace-only input returned the same full 69-row baseline. Whitespace stayed in the input while results behaved like an empty query.

## Boundaries and empty-state recovery

The unique no-match marker, `測試🙂é`, `%_[].*?`, inert text `<b>qa-search-marker</b>`, and 1,024/4,096 repeated `q` characters all produced zero rows and the empty state. Input retained the sampled lengths. No marker `<b>` element appeared. No console errors or uncaught page errors were recorded.

These bounded samples do not establish an unlimited length, a server validation contract, performance limits, Unicode matching correctness or security protection. There was no matching Unicode fixture. The inert markup-like string was a display/input sample, not a security assessment.

## Tradeshow combinations and reset behavior

All three nondefault tradeshow options were inspected. Their filtered baselines contained 56, 7 and 4 rows respectively. A privately selected matching name within each filter produced one row, included the selected fixture and remained a subset of the selected-filter baseline. A synthetic no-match query produced the empty state.

After stable rendering:

- **Clear filters** emptied the search, selected All tradeshows and restored exactly the full 69-row displayed baseline for all three options.
- **Clear search** emptied only the query, preserved the selected tradeshow and restored that filter's baseline.

Preliminary immediate captures incorrectly suggested Clear filters sometimes retained the selection and produced inconsistent result counts. Explicit page-change waits and condition-based DOM stability resolved those inconsistencies. This is an exploration timing issue; no application defect is confirmed. Preliminary snapshots are retained and marked superseded in the evidence index.

## Pagination, reload and API evidence

The initial page contained eight rows. Traversing all pages with current-page waits produced 69 displayed rows, equal to API total/count 69. There were 68 unique rendered row texts: two rows were visually identical. Record IDs were not reconciled, so this is neither proof of duplicate IDs nor a confirmed pagination defect.

Changing the query from page 2 to a synthetic no-match query returned to page 1. Clear filters also returned to page 1. Search text was not in the URL. Reload cleared the query and restored the initial page with eight visible rows. Filter state after reload was default, but it was already default immediately before reload; persistence of a nondefault tradeshow across reload was not independently tested.

Actual initial requests observed: login POST, GET `/api/session`, GET `/api/contacts` and GET `/api/companies`, all HTTP 200. Contacts body keys were `contacts`, `total`, `companies`, `tags`, `tradeshows`, `source`, with 69 contact entries and total 69. No dedicated search endpoint or query-specific API request was observed during the initial search exploration. The final recorder also includes the known read requests associated with reload; it cannot establish a precise per-keystroke network budget or exact debounce time. No mocks were used.

HTTP status, schema inventory, private fixture inclusion and displayed counts are read evidence; full per-record API/UI identity mapping, database correctness and server-side search rules are unverified.

## Responsive, accessibility and visual evidence

At 1440×900 and 390×844, search was visible and focusable, Tab moved to the button named Clear search, and no document overflow was measured in the sampled no-match state. This is partial keyboard/viewport coverage, not full accessibility or real-device certification. Search-path logo/resource semantics were not re-explored; the earlier page-level resource inventory remains historical evidence.

Screenshots are cropped to the synthetic input or empty-state text. They intentionally omit attendee content and the rest of the page; they do not prove full-page layout quality.

- [Desktop search input](../screen_shots/2026-12-21T02-12-32-570Z-attendees-search-exploration/1440-search-input.png)
- [Desktop no-match text](../screen_shots/2026-12-21T02-12-32-570Z-attendees-search-exploration/1440-no-match.png)
- [Mobile search input](../screen_shots/2026-12-21T02-12-32-570Z-attendees-search-exploration/390-search-input.png)
- [Mobile no-match text](../screen_shots/2026-12-21T02-12-32-570Z-attendees-search-exploration/390-no-match.png)

## Evidence and next decisions

- [Final stabilized observations](../results/2026-12-21T02-12-32-570Z-attendees-search-exploration/stable-observations.json): authoritative for functional conclusions; 30 recorded observation entries, including one blocked tag-fixture entry, plus reset/pagination/reload metadata. No test pass/fail totals are claimed.
- [Evidence index and limitations](../results/2026-12-21T02-12-32-570Z-attendees-search-exploration/README.md): precedence and sampling method.
- [Initial inventory](../results/2026-12-21T02-12-32-570Z-attendees-search-exploration/observations.json) and [preliminary follow-up](../results/2026-12-21T02-12-32-570Z-attendees-search-exploration/follow-up.json): early filter/pagination snapshots superseded by final observations.
- [Proposed search follow-up plan](../plan/attendees-search-test-plan-20261221.md): preserves parent ATT IDs; new derived expectations need confirmation before implementation.

Remaining product decisions: supported searchable fields; substring and multi-term rules; case/locale/accent/whitespace normalization; reset and reload persistence requirements; query-length policy; expected search/filter intersection and page-reset behavior. QA prerequisites: an authorized tag fixture, a matching Unicode fixture and private ID-level mapping if exact pagination reconciliation is required. No new defect is confirmed and no application code was changed.

## CDB-ATT-07 — MCP tradeshow combinations follow-up

Status: partial exploration; no automated test execution. The authenticated MCP page exposed four enabled dropdown options: default `All tradeshows` with an empty value, and three fixture-derived tradeshow options. The nondefault values equaled their visible labels. Selecting a tradeshow changed the browser URL to `/contacts?tradeshow=<URL-encoded selected value>`. Actual initial read endpoints were GET `/api/session`, GET `/api/contacts`, and GET `/api/companies`, all HTTP 200. The contacts response had `contacts`, `total`, `companies`, `tags`, `tradeshows`, `source` keys, 69 records and total 69. No write request, failed request or console error was observed in this bounded session.

Preliminary per-option collection recorded 69 and 56 rows for the default and first nondefault option. Later options produced inconsistent counts against the API-derived tradeshow memberships. The collection method did not wait for query-parameter navigation and settled filter state after each change; it also compared raw displayed cell text without normalizing placeholders. These mismatches are **inconclusive exploration evidence**, not confirmed application defects. Name/email/company/location combinations, no-match, clearing, reset, loading and exact record reconciliation were not completed in this follow-up. Earlier search exploration includes positive filter combinations but does not supply the full ATT-07 matrix requested here.

The selected tradeshow name is a URL value, not evidence of a backend identifier. Whether the tradeshow filter updates through the URL, a page data fetch or an API query per change needs a fresh response listener registered before each action and a wait for final URL/table state. The product owner must confirm intended combined AND/OR behavior and reset semantics before assertions are implemented. Raw contact values and dropdown fixture labels are omitted from this report.

## CDB-ATT-07 settled MCP validation — 2026-12-21

Authenticated Playwright MCP inspected the approved CDB target. Four enabled dropdown choices were read dynamically: the empty-valued default All tradeshows and three fixture-derived values. The three nondefault option values equaled their labels and matched strings in the contacts response. These are observed display/value mappings, not verified backend IDs. The selected value appeared as the URL `tradeshow` query parameter. No option names or attendee values are retained in evidence.

Listeners and a read-only route guard were installed before navigation and actions. Actual GET `/api/contacts` returned HTTP 200, no request parameters, and keys `contacts,total,companies,tags,tradeshows,source`; it contained 69 records. No mock was used. Option changes updated the URL; no dedicated filter API endpoint was established. The listener recorded no failed requests, console errors or blocked write attempts. Loading behavior was handled with a bounded wait for URL, dropdown, table and page-index stability; exact spinner behavior was not separately characterized.

Every option was checked across all pages against actual source records after normalizing UI empty-value placeholders. Default: 69/69, nine pages. Three filtered choices: 56/56 across seven pages, 7/7, and 4/4. All had zero unmatched UI rows and zero missing source records by displayed fields/multiplicity. The UI does not expose record IDs, so ID-level identity remains unverified. Earlier mismatches in this report were exploration timing/placeholder artifacts and are superseded by these settled comparisons; no defect is confirmed.

For each nondefault option, a matching existing record was dynamically selected for name, email, company and location terms. All 12 combined cases included the selected record and matched the intersection of the tradeshow membership and observed search model. The OR model predicted broader sets in these cases and did not match the UI. This supports observed **AND** combination behavior for the sampled fixture, pending product confirmation. The generated terms stayed in memory; evidence records source field and length only. Three synthetic no-match combinations produced zero rows and the empty-state message. Clear search preserved the selected tradeshow and restored that option's row count; Clear filters cleared both controls and restored all 69 rows. Changing directly from option 1 to option 2 selected option 2, put its value in the URL and showed seven rows.

Evidence: [sanitized API/UI results](../results/2026-12-21-att07-mcp/sanitized-evidence.json) and [dropdown screenshot](../screen_shots/2026-12-21-att07-mcp/tradeshow-dropdown.png). The screenshot shows only the closed dropdown and contains no attendee data. Remaining requirements: confirm AND semantics, URL persistence/reset contract, whether tradeshow values are canonical identifiers, full pagination/record identity mapping, exact loading feedback and behavior for future options/fixtures. Zero records created or modified; cleanup not required. No scripts or runner tests were generated/executed.

## CDB-ATT-08 First Name sorting MCP follow-up

Authenticated MCP read GET `/api/contacts` (HTTP 200; keys `contacts,total,companies,tags,tradeshows,source`; 69 records). Request/response listeners and a route guard were registered before navigation and clicks; non-read requests were blocked. Zero failed requests, console errors or write attempts were observed. The First name column header contains a sort button and `aria-sort` indicator. Initial indicator was `none`; the initial 69-row order was neither ascending nor descending by a browser `Intl.Collator` with base sensitivity. This does not establish an approved default business order.

Across all nine result pages, first click gave `aria-sort=ascending` and ascending names; second click gave `aria-sort=none` and the original unsorted order. Three further clicks repeated ascending → none → ascending. A descending state was not observed. No API request occurred during sort clicks, supporting client-side sorting of the loaded contacts. There is no observed server-side sort endpoint, field or direction parameter. This may be an application defect if descending is required; the business sorting cycle needs confirmation before defect classification.

The source fixture had one duplicate first-name group containing 14 records, no empty/null names, no non-ASCII names and no all-uppercase/all-lowercase names. Duplicate tie-break order, null placement, case-sensitive ordering and Unicode collation therefore remain unresolved. The initial and sorted states each displayed 69 rows over nine pages. UI emails were mapped privately to source IDs; 68 unique IDs represented 69 displayed rows because two source records share the same displayed email, so this mapping does not prove ID-level preservation. No raw names, emails or IDs were retained. Search/filter combination sorting and full record-multiset preservation require further bounded comparison. No scripts or runner tests were generated/executed in this exploration.

## CDB-ATT-09 Pagination Boundaries MCP exploration

Authenticated MCP read GET `/api/contacts` (HTTP 200, no page/limit/offset parameters; keys `contacts,total,companies,tags,tradeshows,source`; 69 records and total 69). Listeners and a read-only route guard were installed before navigation and page actions. Page actions produced no new API reads, supporting frontend pagination in this session. No mocked response, failed request, console error or blocked write attempt was observed. The loading row was excluded by requiring nine data cells and stable table/page state; exact spinner behavior remains unverified.

Available controls: Previous page, Next page, and context-dependent numbered page buttons. Dedicated First page and Last page buttons were absent; Page 1 and Page 9 provided direct navigation in this fixture. Page 1 had Previous disabled and Next enabled. Page 9 had Previous enabled and Next disabled. Next traversed pages 1–9; Previous returned 9→8; numbered buttons navigated 8→1 and 1→9. The observed page size was eight data rows, inferred from pages 1–8; page 9 had five rows. This is a fixture observation, not a hardcoded requirement.

Collecting all pages yielded 69 rows, equal to the authorized API array length. Every displayed email mapped to a source contact, but two source records share the same displayed email; the email-based mapping yielded 68 unique IDs for 69 rows and cannot prove missing/duplicate IDs. Full displayed-field multiset reconciliation was established in the preceding ATT-04 MCP exploration. For exact ID-level validation, a stable unique UI identifier or authorized private composite mapping is needed. No pagination defect is confirmed.

Under each dynamic nondefault tradeshow selection, paginated totals matched API tradeshow memberships: 56 rows/7 pages, 7 rows/1 page, and 4 rows/1 page. From the last filtered page, a synthetic no-match query reset the current page to 1 and displayed zero rows with `No attendees found`. Clear search kept the selected tradeshow and page 1. Selecting the default dropdown option returned to page 1. A preliminary attempt to click Clear filters after Clear search timed out because that empty-state button was no longer present; this was an exploration sequence error, not a product failure. Earlier ATT-07 evidence covers Clear filters while the empty state is active.

An exact page-size result set, a single-record result set, and a distinct null-ID fixture were not established in this bounded exploration; those cases remain blocked by suitable authorized data/identity mapping. Pagination under active First Name sort and arbitrary positive search remains to be compared across all pages. Product owner must confirm page size, reset semantics and whether direct First/Last controls are required. No new executable scripts or runner tests were created/executed.

### ATT-09 blocker resolution follow-up

A fresh authenticated MCP read of GET `/api/contacts` returned 69 records with 69 distinct string IDs. The table rows had no ID attributes, and there were no attendee detail links; email links were `mailto:`. Edit buttons exposed names but not IDs. Using all displayed fields as a private composite mapped 67 rows uniquely to 67 API IDs. The remaining two rows on page 8 were visually identical and each matched two distinct API records. All 69 rows matched at least one source record; no uniquely mapped ID repeated. Thus the displayed-value multiset covers the 69 source records, but **ID-level missing/duplicate detection for those two rows remains blocked**. Email or name alone must not be used as an identity key.

The loaded contacts page chunk was read through MCP and contained `Math.ceil(es.length/8)`, evidence that the currently deployed client code computes pages using eight. No approved requirement or configurable page-size setting was found in the reviewed requirements. Eight remains an observed implementation value, not a required assertion.

The earlier ATT-09 reset sequence timed out after Clear search because Clear filters was absent once the empty state disappeared; this was a sequence error. In a corrected pass, each nondefault tradeshow yielded 56/7, 7/1 and 4/1 rows/pages, equal to API membership counts. From each filter's last page, a synthetic no-match query moved to page 1 with zero rows; Clear search preserved the selected tradeshow and page 1; choosing the default option returned to page 1. The first/last boundary controls and direct numbered navigation retain the preceding verified findings.

Initial actual API reads were GET `/api/session`, `/api/contacts` and `/api/companies`. Traversing pages and changing local search terms produced no pagination-specific API request, offset, limit or page parameter in the explored windows. Tradeshow selection changes the URL query parameter and was checked after URL/table settling. This supports frontend pagination for the explored scenarios; it does not prove all possible datasets or routes share that architecture. No mocked response or record write was used. Additional combinations with active sort and positive search, an exact page-size fixture, and a stable ID exposed in the UI remain unavailable or unverified. Product confirmation is still required for reset and page-size expectations.

### ATT-08 sorting blocker follow-up

Authenticated MCP again captured actual GET `/api/contacts` (HTTP 200, 69 records) with response listeners and a non-read route guard installed before actions. The First Name header exposes one button and `aria-sort`; no separate descending control was found. The observed cycle remains `none → ascending → none`, including repeated clicks. No sort API request or sort query parameter was observed. This supports client-side sorting for these scenarios, not a general architecture guarantee. Missing descending remains a potential defect only if the product owner requires it.

Across all nine pages, ascending order contained the same 69 displayed records as the initial state when compared as a multiset. A second click restored the exact original row sequence. The duplicate first-name group contained 14 records. Its relative order changed under ascending sort, but all rows remained; tie-break rules are unconfirmed and cannot be judged as defective from observation alone. No empty/null or Unicode first-name fixture was present. All-uppercase/all-lowercase fixtures were also unavailable; locale and case ordering remain blocked.

Existing authorized records supplied dynamic company searches and tradeshow selections. Search-only (9 rows), tradeshow-only (56 rows), and combined (9 rows) each sorted ascending across all result pages, retained the same displayed record multiset and restored their pre-sort order when the sort was removed. `aria-sort=ascending` remained set while applying search, selecting and changing tradeshow options, clearing search, and clearing the filter. No API read was triggered by sort clicks or local search/filter changes in the observed windows. Zero blocked writes and no console errors were observed. Contact values, IDs and queries were kept in memory; no raw personal data is retained.

Remaining business decisions: required sort cycle, duplicate-name tie break, locale/case comparison and whether sort should persist across filter changes. Empty/null, Unicode and unusual-case branches are blocked by missing authorized fixtures. No scripts or runner tests were generated or executed.

## CDB-ATT-12 Save success read-only prerequisite inspection

Status: BLOCKED before Save. The existing plan names `https://cdb.dev.ckt.ph` as the approved target, but its production/staging classification was not independently verified. The session contains no explicit attendee-create authorization, write budget, approved synthetic email domain, or authorized cleanup procedure. MCP installed a route guard blocking non-read methods before opening the form. No Save click or API write occurred; zero records created and cleanup was unnecessary. Actual GET `/api/session`, `/api/companies` and `/api/contacts` returned HTTP 200. No create endpoint, payload, response status/body, business result, success feedback or persistence claim can be made.

The Add attendee form contains: required First name text (`maxlength=100`, non-whitespace pattern `.*\\S.*`), optional Last name text (100), required Email input (`type=email`, 150), optional Company select (13 enabled options including default empty-valued No company), optional City and State text (100 each), and optional Country text (`maxlength=2`, pattern `[A-Za-z]{2}`). These are observed browser attributes, not approved backend rules. With the form empty, First name and Email reported `valueMissing`; other inputs were locally valid. The form has Upload Excel or CSV, Cancel and Add attendee submit buttons. Cancel closed the form without a non-read request.

A unique synthetic first-name candidate was generated in memory only and was not entered. A complete attendee could not be generated safely because no synthetic email domain/delivery constraints were approved. No screenshot of the live form was retained because attendee/company labels could reveal fixture data. No scripts or runner tests were generated or executed.

To unblock ATT-12, obtain explicit authorization for exactly one permanent creation, a confirmed nonproduction target, approved email domain and other synthetic formats/ranges, bounded write budget, and cleanup decision/method (including permission to leave the record if cleanup is unavailable). Then register request/response listeners before one Save, capture sanitized actual contract and UI feedback, perform one fresh authorized read, compare the saved fields and creation count, and do not retry the write automatically. A separate cleanup action requires its own authorization.

### ATT-12 authorized one-write execution — 2026-12-21

Retention policy update: the user approved retaining successfully created QA attendees in CDB Staging. Cleanup is not required, and the previous one-request creation budget remains exhausted. The created synthetic values and returned ID are preserved in the [traceability record](../results/2026-12-21-att12-mcp/created-qa-attendee.json). This record contains synthetic QA data only; no existing attendee was modified or deleted. Future executions require a new bounded write authorization and fresh unique valid `@test.com` data. Failed or timed-out write requests must not be retried automatically. The historical cleanup notes below describe what was known at execution time and are superseded by this approved retention policy.

The user explicitly authorized one attendee creation at `https://cdb.dev.ckt.ph`, maximum one creation request, synthetic email domain `@test.com`, and no automatic retry. The MCP context guarded non-read methods; exactly one write was sent. A unique synthetic first name and email were generated in memory, with valid Last name, City, State, two-letter Country and one enabled Company option. All form inputs passed browser validity before submission. Personal values and the resulting record ID are redacted from stored evidence.

The actual request was JSON `POST /api/contacts` with keys `first_name,last_name,email,company,city,state,country`. The actual response was HTTP 201 with keys `id,first_name,last_name,email,company,city,state,country,tradeshows,name,tags,color`. The returned ID was present and all submitted field values in the response matched. The form closed and the page remained `/contacts`. The captured alert text was empty, so no specific success message is verified. No mock was used.

A fresh GET `/api/contacts` returned HTTP 200 with 70 contacts/total, up from 69 before creation. Exactly one record matched the new ID and synthetic email, and all submitted fields including Company matched. Searching the new email showed one table row. This verifies persistence through an authorized fresh read, not direct database access. Exactly one creation request was sent and no unexpected write was observed.

Cleanup was **not performed**. The stated Attendees UI has no Delete control and no verified deletion method was provided; the conditional cleanup budget does not justify inventing a DELETE endpoint. The new QA record remains in the target environment. No existing record was modified or deleted. See [sanitized API/UI evidence](../results/2026-12-21-att12-mcp/sanitized-evidence.json) and [masked table screenshot](../screen_shots/2026-12-21-att12-mcp/created-attendee-table-masked.png). The screenshot masks all attendee rows before capture; it proves safe layout capture, while the sanitized evidence carries the comparison results. No automation script or runner test was generated/executed.

## CDB-ATT-13 negative and duplicate Save read-only exploration

Status: BLOCKED before any Save request. The approved target is CDB Staging at `https://cdb.dev.ckt.ph`; the previous ATT-12 creation budget is exhausted and no new bounded budget for negative submissions was supplied. A route guard blocked non-read methods. MCP read actual GET `/api/contacts` (HTTP 200; 70 records), opened Add attendee, checked browser validity without Save, then cancelled. Zero write requests were sent or blocked, zero records created, and no cleanup is required under the approved retention policy.

The retained ATT-12 QA attendee was found by its recorded API ID and is available as an authorized fixture. Its email and full name each appeared once in the current response. Raw values and ID are kept in the existing [traceability record](../results/2026-12-21-att12-mcp/created-qa-attendee.json), not repeated here. This read-only step preceded the later duplicate-email submission. The business owner has since confirmed that shared email addresses are allowed; combined-field duplicate and other server-validation rules remain unverified.

Observed browser constraints: First name required, max 100, `.*\\S.*`; Email required, type email, max 150; Last name, City and State optional, max 100; Country optional, max 2, `[A-Za-z]{2}`; Company optional select. Empty First name/Email set `valueMissing`; whitespace-only First name set `patternMismatch`; malformed email set `typeMismatch`; `P1` Country set `patternMismatch`. A valid-shape sample passed local form validity. Filling 101/151/3 characters into the relevant limited fields retained only 100/150/2 respectively. These are frontend HTML behaviors only, not backend validation requirements or proof of accepted data. Controlled invalid values were entered locally and cleared by Cancel.

Because no negative POST was authorized, there is no actual rejected request payload, endpoint response, HTTP/business status, UI rejection message, post-rejection form state or before/after dataset comparison for a submission. ATT-12 established the positive JSON POST `/api/contacts` contract, but a negative response contract must be observed before mocking it. The form closed on Cancel without a write; no console error was observed. No automation scripts or runner tests were generated or executed.

To unblock: confirm the required duplicate and invalid-value business rules, approve a new bounded write budget that counts every attempted negative submission, specify which cases may run and their stop conditions, and retain the existing QA fixture. Register request/response capture before each single submission; inspect the actual response and perform a fresh read after each. Stop all further writes if a supposedly negative case creates a record, fails or times out. No automatic retries, modification or deletion of existing records.

### ATT-13 authorized bounded negative exploration — 2026-12-21

The user authorized at most five Save requests, one per scenario, against CDB Staging, using the retained ATT-12 QA attendee and `@test.com` data. MCP registered request/response listeners before actions and guarded writes to POST `/api/contacts`, with a hard cap of five. The initial actual GET `/api/contacts` returned 70 records. No mock was used.

Four browser-invalid scenarios were attempted once each through the visible Save button: empty required First name/Email, whitespace-only First name, malformed Email, and `P1` Country. HTML validity blocked each submission before any request. The form stayed open and entered values remained for correction. These cases consumed zero write requests. They establish frontend validation only; backend negative behavior is unobserved.

The duplicate-email scenario used the retained QA fixture email with a newly generated synthetic first name. Exactly one JSON POST `/api/contacts` was sent with keys `first_name,last_name,email,company,city,state,country`. The actual response was HTTP 201 with a new ID and record fields, without a separate business-status field. The form closed; an alert element was present but had no captured text. A fresh GET `/api/contacts` returned 71 records, including exactly one new record with the returned ID; the new record matched all submitted fields. Two records now share the QA fixture email. No existing record was modified. The new QA record is retained under the approved policy; cleanup is not required. See [sanitized evidence](../results/2026-12-21-att13-mcp/sanitized-evidence.json) and [synthetic record traceability](../results/2026-12-21-att13-mcp/retained-qa-record.json).

At execution time, this creation triggered the user-defined stop condition, so all further writes stopped after one of five authorized requests. The business owner has since confirmed that duplicate email addresses are allowed. Reclassify this submission as a **positive validation scenario**: two distinct attendee IDs may share the same email, with HTTP 201 and fresh-read persistence as observed. Email alone is not a unique record identifier. The accepted duplicate email is neither a defect nor an unresolved requirement. Duplicate full attendee information and other backend-negative cases were not submitted and remain separate, unconfirmed rules. No rejected API response contract was established, so mocked rejection tests remain blocked. The frontend validation findings above remain unchanged. No automatic retries, deletes or record modifications occurred. No scripts or runner tests were generated or executed.

### ATT-13-04 backend validation preflight — 2026-12-22

The user proposed eight backend outcomes for an APIRequestContext exploration and authorized at most eight POST `/api/contacts` requests. The existing approved plan confirms only duplicate-email acceptance; it explicitly leaves identical full-attendee data and backend rejection rules unresolved. The proposed outcomes therefore remain **pending business-rule confirmation** before any POST. Frontend `required`, `type`, `pattern`, and `maxlength` attributes above do not establish backend rules or an error contract. The eight-request authorization is a ceiling, not evidence that any scenario is approved to execute.

Read-only Playwright MCP preflight reached `https://cdb.dev.ckt.ph/contacts`, but a direct same-origin GET `/api/contacts` returned HTTP 401 with a `detail` response object. That call did not use the application's authenticated request setup and cannot provide a current baseline. No contact values, credentials, or response detail were recorded. No APIRequestContext submission was attempted, no POST was transmitted, and the write budget remains unused for this exploration. Restore the approved authenticated read path and verify GET 200, parsed `contacts` and `total`, and stable IDs before any separately approved scenario. The HTTP 401 is an authentication/preflight blocker, not a validation result.

Authentication follow-up: the successful ATT-12 run created a browser context, allowed one POST `/api/session/login`, waited for its HTTP 200 response and `/dashboard`, then registered a GET `/api/contacts` response wait before navigating to `/contacts` and parsed its body promptly. It used the approved environment-backed account; no token was hardcoded. The current MCP session's same-origin browser GET returned 401. A separate read-only `page.context().request.get('/api/contacts')` probe returned HTTP 502 with no parseable JSON; neither probe establishes a baseline. The latter is an APIRequestContext read, not an attendee POST. Because the current instruction bars **all** POST requests until backend rules and limits are approved, the ATT-12 login POST cannot be replayed without clarification. No new login or contacts POST was sent. Current baseline IDs and total remain unavailable; the ATT-13-04 contacts write budget remains 0/8 used.

Authenticated read validation (2026-12-22): the user separately allowed **one authentication POST only**. A fresh Chromium context used the same approved environment-backed Staging account and ATT-12 login flow, with a route guard permitting one exact POST `/api/session/login` and blocking all other non-read methods. Login returned HTTP 200 and reached `/dashboard`. The authenticated context's APIRequestContext then made an actual GET `/api/contacts`: HTTP 200, JSON parsed, keys `contacts,total,companies,tags,tradeshows,source`. `contacts` was an array of 75 records, `total` was 75, every record had a present ID, and all 75 IDs were unique. The sorted ID-set SHA-256 digest was `879503a0c8549562292eafe9e689633aaa08e68668aee47092dead535bd7d87e`; raw IDs and attendee data were kept in memory and not reported. One authentication POST, zero contacts POSTs and zero blocked write attempts occurred. This establishes that the approved authenticated APIRequestContext path can supply the pre-write baseline; a new fresh baseline is still required immediately before each later authorized scenario. The prior MCP 401/502 probes remain historical preflight evidence, not current authentication failures.

Remaining ATT-13-04 blockers: explicit approval of the proposed backend outcomes and applicable maximum lengths; actual negative response contract and persistence results. The eight-contact-POST budget remains entirely unused (0/8). No attendee automation was generated or executed.

### ATT-13-04 approved backend API exploration — 2026-12-22

The user explicitly approved all eight proposed business outcomes and maximum lengths: First name/Last name/City/State 100, Email 150, Country 2. A separate eight-request budget covered actual POST `/api/contacts` only. Run `2026-12-22-att13-04-api-mxy4w9zs` used the approved environment-backed Staging account, one authentication POST and eight contacts POSTs through an authenticated APIRequestContext. No retry, modification, deletion, mock, or browser form submission occurred. The initial fresh GET returned HTTP 200 with a parseable `contacts` array and `total`; both contained 75 records with present, unique IDs. Each case had another fresh GET before its POST and after its response. The request payload shapes, field types/lengths, HTTP status, response keys and validation messages, before/after counts, ID-diff results, and comparisons are in [sanitized actual API evidence](../results/2026-12-22-att13-04-api-mxy4w9zs/sanitized-evidence.json). Raw credentials, tokens, attendee fields and IDs were not saved in this evidence.

| Approved case | Submitted variation | Actual API result | Fresh-read result | Assessment |
| --- | --- | --- | --- | --- |
| Empty First Name | `first_name` empty string | 422, `detail`: “First name: String should have at least 1 character” | No new ID or existing-record change | Meets rejection rule. |
| Empty Email | `email` empty string | 422, `detail`: “Email: String should have at least 3 characters” | No new ID or existing-record change | Meets rejection rule. |
| Invalid email format | Malformed generated `@test.com` value | 422, `detail`: “Email: Enter a valid email address.” | No new ID or existing-record change | Meets rejection rule. |
| Invalid Country format | Two-character nonletter value | 422, `detail`: “Country: Use a two-letter country code, such as PH or US.” | No new ID or existing-record change | Meets rejection rule for this sample. |
| Exceeding maximum field length | 101-character First name | 422, `detail`: “First name: String should have at most 100 characters” | No new ID or existing-record change | Meets First Name length rule for this boundary. |
| Missing required JSON properties | Omitted `first_name` | 422, `detail`: “First name: Field required” | No new ID or existing-record change | Meets rejection rule for this property. |
| Invalid data types | Numeric `first_name` | 422, `detail`: “First name: Input should be a valid string” | No new ID or existing-record change | Meets rejection rule for this type. |
| Completely identical attendee information | Seven attendee fields copied from the retained, ID-verified `@test.com` QA fixture | **409**, `detail`: “An attendee with the same first name, last name, and email already exists.” | No new ID or existing-record change | Met the subsequently revised rejection rule; originally filed as D01 under the former acceptance rule. |

All eight actual response bodies had a top-level `detail` key. The sanitized evidence stores the observed validation message and response keys rather than the complete raw body; nested error-object shape and other untested messages remain unconfirmed. Every after-read showed zero new, removed, or modified existing IDs. The total remained 75 throughout this run. The exact-duplicate response conflicted with the requirement in force during exploration; the owner later revised that requirement to rejection. The message indicates a three-field duplicate criterion, but one fixture cannot establish the full backend uniqueness rule. Duplicate-email acceptance with different attendee information remains valid and separate.

**CDB-ATT-13-04-D01 — Closed, no longer a valid defect.** At exploration time, exact duplicate rejection was filed against the then-approved acceptance rule. The business owner subsequently revised the requirement: a completely identical attendee must be rejected with HTTP 409, no new record, unchanged total and unchanged existing records. The actual API exploration returned 409 with the documented `detail`, zero new IDs and no existing-record changes. Historical evidence and the original discrepancy are retained for traceability; no backend fix is required for D01. This revision does not change the confirmed positive rule for duplicate email addresses when other attendee information differs.

Coverage limits: the one-case-per-rule budget did not test each individual maximum (Last Name, Email, City, State, Country), missing Email as a JSON property, or other invalid types. The current eight-contact-POST budget is exhausted (8/8); additional actual API checks require new authorization. No Playwright Test automation was generated or run; update and approval of the plan remain prerequisites for automation.

Remaining blockers: explicit approval of the eight proposed business outcomes and applicable maximum lengths; an authenticated APIRequestContext baseline; actual backend success/rejection statuses, bodies, and messages; before/after ID and existing-record comparisons. Do not infer validation behavior from HTTP status alone. Stop further writes on an unexpected creation, request failure, or timeout. Preserve the historical ATT-13 duplicate-email evidence separately.

## CDB-ATT-14 Existing attendee Edit and Cancel safety

Authenticated Playwright MCP used the retained authorized QA attendee selected by its stable API ID, then located exactly one table row by a full displayed-field comparison. The displayed email was not used alone as identity. A route guard blocked non-read methods, and request/response listeners were installed before navigation and Edit actions. Actual initial GET `/api/contacts` returned HTTP 200, 71 records and keys `contacts,total,companies,tags,tradeshows,source`. No mock was used.

The row's Edit button was visible, enabled and had an accessible name containing the selected attendee name. Clicking it opened an Edit form with First name, Last name, Email, Company, City, State and Country. All seven prefilled values matched the selected API record. The form offered Cancel and Save changes. Opening Edit sent no new request, supporting use of already loaded frontend data for this fixture. No separate edit-read endpoint or parameters were observed; this does not establish that all edit paths are client-only.

Cancel closed the form without changing or submitting fields. Reopening the same row showed the same prefilled values; a second Cancel closed it. A fresh GET `/api/contacts` returned HTTP 200 and 71 records, with exactly one record matching the selected ID and its complete API object unchanged from the initial read. No non-read request was sent or blocked, and no existing record was modified. No confirmed application defect was found in this read-only scope.

Evidence: [sanitized API/UI comparisons](../results/2026-12-21-att14-mcp/sanitized-evidence.json) and [Edit form screenshot with input/select values masked](../screen_shots/2026-12-21-att14-mcp/edit-form-masked.png). The screenshot supports layout/form visibility only; values are verified by the in-memory comparison summarized in sanitized evidence. Edit Save, Delete, Send, other roles, and persistence after a changed but cancelled form were outside this approved read-only exploration. No automation scripts or runner tests were generated or executed.

## CDB-ATT-06 Whitespace and Boundary Search MCP exploration

Authenticated MCP captured actual GET `/api/contacts` before search actions: HTTP 200, top-level keys `contacts,total,companies,tags,tradeshows,source`, 71 records. Request/response listeners and a non-read route guard were installed before exploration. No mock, write request, console error or failed network request was observed. Positive-search data was selected dynamically from an existing authorized ASCII first-name fixture; earlier ATT-04 field coverage was not repeated.

The `Search attendees` text input has no declared `maxlength`, `minlength` or `pattern` and is not required. Thirteen independent scenarios reset search, tradeshow selection and page 1 before action. Entered and retained lengths matched in every case: empty (0), three spaces (3), fixture name (4), two leading/trailing spaces (6 each), surrounding spaces (8), repeated internal spaces (6), a Unicode sample (5 UTF-16 code units), punctuation (7), mixed characters (11), and repeated-character queries of 256, 512 and 1,024. These are tested input lengths, not discovered application limits. No truncation, document overflow or instability appeared at the sampled lengths.

Empty and whitespace-only queries returned all 71 source records. Original, leading-space, trailing-space and surrounding-space queries returned the same one-record set. The repeated-internal-space sample returned zero records; the approved ATT-04 trim and case-insensitive substring model also predicted zero for this data. This supports trimming at the ends for this sample, while internal whitespace normalization remains an unconfirmed business rule. Unicode, punctuation, mixed-character and long samples returned zero rows; no matching Unicode fixture exists, so Unicode matching correctness and locale behavior remain blocked. Every scenario's complete paginated displayed-value multiset matched the actual contacts dataset filtered by the approved ATT-04 model. This model is an approved search test oracle for the sampled rules; it is not a direct backend search contract.

No scenario generated a new API request, supporting client-side filtering for these observed actions. Clear search after a long no-match query emptied the input and restored the complete 71-record displayed multiset. The empty-state message was captured in a [safe cropped screenshot](../screen_shots/2026-12-21-att06-mcp/no-match-message.png). [Sanitized evidence](../results/2026-12-21-att06-mcp/sanitized-evidence.json) contains input lengths, counts, API metadata, comparison booleans and errors only. Raw attendee values and queries were kept in MCP memory and omitted. No automation scripts or runner tests were generated or executed. Requirements for maximum allowed length, internal whitespace normalization, locale/Unicode matching and performance thresholds remain unresolved.
