# CDB Attendees test plan — 2026-12-21

Status: approved by user on 2026-12-21 for the documented read-only and safe browser-local scope. Unresolved requirements and explicitly blocked cases remain blocked; this approval does not authorize actual writes. Reference: prompts/explore-and-test-planning.md; [exploration](../exploration/attendees-exploration-20261221.md). No Codegen reference.

Execution update: seven automated checks passed in Chromium on 2026-12-21: ATT-01/02/05/10 fully covered, ATT-03/11/15 partially covered. Remaining coverage and nine blocked cases are recorded in the [execution report](../results/2026-12-21T01-57-52-740Z-cdb-attendees/summary.md). No actual record writes authorized or performed.

Latest ATT-04 amendment: MCP exploration completed with 54 dynamic positive-search comparisons; updated expectations remain proposed pending confirmation. Earlier read-only scope approval does not approve new assertions. See [search follow-up plan](attendees-search-test-plan-20261221.md).

Scope: read-only listing, filters, sorting, pagination, form inspection and safe browser-local validation. Current standing local authorization covers one ATT-12 synthetic creation and the eight approved ATT-13-04 backend submissions in Chromium, each under its separate bounded write limit. Other writes need separate authorization. Successful synthetic QA attendees are retained in Staging; cleanup is not required. Do not edit/delete existing contacts or send email.

Prerequisites: CDB_BASE_URL/CDB_USERNAME/CDB_PASSWORD in .env; approved target https://cdb.dev.ckt.ph. Start with Chromium and one bounded authenticated context; mobile viewport checks explicit. Other browsers require reviewed selection. No secrets, tokens, names, emails or IDs in logs/screenshots/reports. Store evidence under projects/cdb/results/<run-id>/ and screen_shots/<run-id>/.

Data: reproducible unique search seed, safe generated strings; existing authorized fixture for matching/duplicate checks. No test records generated in exploration. UI observations are not automatically product requirements. API evidence is actual GET, with no database verification.

## CDB-ATT-01 — Unauthenticated access

Priority: P1.

Steps / test data: Fresh context opens /contacts.

Expected / requirement basis: Redirect to /login as observed; capture session business result safely.

Dependencies / blockers: No credentials.

API/evidence: register response capture before actions; compare sanitized status/business result with UI. For read-only actions monitor writes and abort unexpected submissions. Preserve errors and distinguish mocked vs actual evidence.

## CDB-ATT-02 — Authenticated list structure

Priority: P1.

Steps / test data: Use .env once; inspect headings, columns, search, filter and pagination after loading.

Expected / requirement basis: Observed structure rendered; loading row not treated as empty.

Dependencies / blockers: Authorized CDB account; no fixed fixture counts.

API/evidence: register response capture before actions; compare sanitized status/business result with UI. For read-only actions monitor writes and abort unexpected submissions. Preserve errors and distinguish mocked vs actual evidence.

## CDB-ATT-03 — List API reconciliation

Priority: P1.

Steps / test data: Register contacts response listener before loading; compare totals and visible page records privately.

Expected / requirement basis: GET /api/contacts 200 with observed schema; UI matches confirmed filtering/page mapping.

Dependencies / blockers: Pagination and source semantics need exploration; do not report raw records.

API/evidence: register response capture before actions; compare sanitized status/business result with UI. For read-only actions monitor writes and abort unexpected submissions. Preserve errors and distinguish mocked vs actual evidence.

## CDB-ATT-04 — Positive search

Priority: P1. Status: exploration updated; materially expanded assertions are proposed and await confirmation.

Prerequisites: authenticated Playwright MCP session at the approved CDB target, write guard and request/response listeners installed before actions, actual contacts response captured/consumed, and an authorized populated fixture for each branch. Latest evidence: [MCP positive-search findings](../exploration/attendees-search-exploration-20261221.md#cdb-att-04--playwright-mcp-positive-search-validation).

Steps / test data: Dynamically select existing records from the actual contacts response for first/last/full name, email, company, city/state/country and individual tradeshow labels. Prefer terms with field-discriminating fixtures and retain raw data only in memory. Independently inspect whole-field, partial, uppercase, lowercase, leading-space and trailing-space queries; include multiple matching records and every result page. Reset query/filter/page before each query; use bounded condition-based rendering waits.

Expected / requirement basis: Product owner must confirm supported fields, whether whole-value input means exact equality or substring matching, case/space normalization and cross-field breadth. Do not convert observed behavior into approved requirements. The latest 54 MCP exploration comparisons matched a trimmed case-insensitive substring hypothesis; this is not a test-runner pass or approval.

API/evidence: Observed GET /api/contacts, no query parameters/body, HTTP 200, contacts/total/companies/tags/tradeshows/source. No dedicated search endpoint or query-triggered request/response observed in 54 windows. Capture request method/path/parameter names/status/schema and sanitized response before searching. Reconcile all eight UI data columns and multiplicities with actual response records across all result pages; label any candidate filtering model as a hypothesis, not an independent server oracle. Save masked positive screenshots and sanitized mismatch/error metadata.

Dependencies / blockers: MCP authentication was supplied manually for exploration. Updated product expectations still require confirmation before automation. Tags have no populated fixture; locale/multi-term rules unverified. UI exposes no record IDs, so ID-level reconciliation is unavailable. Preserve existing historical suite results and blocked write cases.

Write risk: Read-only; allow a bounded authentication POST only when needed, then block every non-read method. Stop on unexpected write attempts. No create/edit/delete/import/email authorization.

## CDB-ATT-05 — No-match search and reset

Priority: P1.

Steps / test data: Generate unique marker; inspect no-match feedback, activate Clear filters.

Expected / requirement basis: Observed No attendees found plus helper text; reset restores unfiltered fixture.

Dependencies / blockers: Clear filters activation still needs exploration.

API/evidence: register response capture before actions; compare sanitized status/business result with UI. For read-only actions monitor writes and abort unexpected submissions. Preserve errors and distinguish mocked vs actual evidence.

## CDB-ATT-06 — Whitespace and boundary search

Priority: P2. Status: approved automation implemented and executed for empty/whitespace-only, leading/trailing/surrounding spaces, 256/512/1,024-character retention and Clear search. [MCP evidence](../exploration/attendees-search-exploration-20261221.md#cdb-att-06-whitespace-and-boundary-search-mcp-exploration); [execution report](../results/2026-12-21T06-27-16-786Z-cdb-attendees/att06-execution-report.md).

Prerequisites: approved CDB target and authorized read-only attendee fixture; capture the actual GET `/api/contacts` response before searching. Register request/response, console-error and failed-request listeners before actions. Block every non-read request after the bounded authentication POST. Keep attendee values in memory and evidence sanitized.

Steps / test data:

1. Inspect the search input's type, required state, `maxlength`, `minlength`, pattern and other declared restrictions. Record observed attributes without inferring a server limit.
2. Dynamically select a populated authorized name. Independently reset search, tradeshow filter and current page before querying with the original value, empty input, spaces-only input, two leading spaces, two trailing spaces, spaces on both sides and repeated internal spaces.
3. Enter controlled Unicode, punctuation and mixed-character samples. Mark matching accuracy blocked if the authorized dataset has no matching fixture.
4. Enter generated 256-, 512- and 1,024-character queries in increasing order. After each, compare entered and retained lengths; inspect result stability, page overflow, console/network errors and loading. Stop increasing length on instability.
5. Traverse every result page. Compare all eight displayed data columns and record multiplicities against the actual contacts dataset using the approved ATT-04 trim and case-insensitive substring model for its confirmed scope. Compare the original query's result set with each surrounding-whitespace variant. Clear search and verify restoration of the appropriate unfiltered result set.

Expected result / requirement basis: The latest MCP sample retained every tested input length. Empty and spaces-only queries returned the full list; leading, trailing and surrounding spaces matched the original name query; Clear search restored the full list. Repeated internal spaces produced no match for one ASCII fixture. All 13 sampled displayed-result multisets agreed with the approved ATT-04 model. These are observations to inform proposed regression assertions, not evidence of a declared maximum, general Unicode matching rule, internal-whitespace normalization rule or performance service level.

API and evidence: Actual GET `/api/contacts` returned HTTP 200 with `contacts,total,companies,tags,tradeshows,source`. No new API request occurred for sampled searches or Clear search, consistent with client-side filtering in this session. Retain sanitized query categories, lengths, result counts, multiset-comparison outcomes, errors and safe cropped screenshots; label actual and mocked evidence separately. No mocks were used in exploration.

Blocked / not run: maximum allowed query length and server limits are unspecified; internal-whitespace rules beyond the one sample, Unicode/locale matching and performance thresholds need approved rules and suitable fixtures. Punctuation assertions are not approved. Permanent-write cases remain outside this read-only scope. The approved nine ATT-06 automation cases passed in Chromium; full read-only regression passed 27/27 with no retries or writes.

## CDB-ATT-07 — Tradeshow filter combinations

Priority: P1. Status: user approved the listed read-only scenarios for automation; eight ATT-07 tests passed in Chromium and the full read-only suite passed 35/35. The earlier preliminary count mismatches were caused by unsettled navigation and placeholder comparison; they are not confirmed defects. See [settled exploration](../exploration/attendees-search-exploration-20261221.md#cdb-att-07-settled-mcp-validation), [sanitized MCP evidence](../results/2026-12-21-att07-mcp/sanitized-evidence.json), and [execution report](../results/2026-12-21T06-45-40-957Z-cdb-attendees/att07-execution-report.md).

Prerequisites: approved CDB read-only account; actual HTTP 200 GET `/api/contacts` with `contacts,total,companies,tags,tradeshows,source`; dynamic authorized contact fixtures; request/response and console/failure listeners registered before each action; non-read route guard. Keep raw attendee values and dropdown labels in memory. Use fresh page state, bounded waits for URL, selection, table and pagination stability, and all-page comparisons by eight displayed fields with multiplicity. Do not use email or name alone as a unique ID.

Proposed cases (one option or query per independent case):

| ID | Action and dynamic data | Proposed expected result / evidence basis |
| --- | --- | --- |
| ATT-07-01 | Enumerate every enabled option, its label/value, and default; select the default. | Empty-valued All tradeshows produced the unfiltered source multiset in MCP. Compare default UI rows and total with actual contacts; record option mapping without hardcoded names. |
| ATT-07-02 | Select each enabled nondefault option; traverse every result page. | Displayed rows and counts equal source records whose `tradeshows` include the selected value, after UI placeholder normalization. Record the selected URL `tradeshow` value; treat it as a URL value, not a confirmed backend ID. |
| ATT-07-03 | For each applicable nondefault option, derive name, email, company and location queries from existing matching contacts. | Observed 12 combinations matched the intersection of tradeshow membership and approved ATT-04 search matching; use a fixture where AND and OR predict different results and compare complete multisets. **AND as a business expectation requires confirmation.** |
| ATT-07-04 | Enter a generated no-match query under each nondefault option. | Observed empty state and zero rows; confirm all-page count and no unintended record change. |
| ATT-07-05 | Change directly between nondefault options, clear only search, then clear both controls. | Observed URL/selection changed with option; Clear search retained the selected tradeshow and restored its rows; Clear filters restored all rows. **Reset and URL persistence requirements require confirmation.** |

For every case, capture actual request method, endpoint, query parameters, response status/schema if a request occurs, selected option metadata, result count, multiset-comparison outcome, console/network errors and safe screenshot. Option changes updated the URL in MCP; no dedicated filter API was established and no new API response is required for client-side actions. Label actual and mocked evidence separately; no mocks are planned. Stop on unexpected write attempts or instability.

Blocked / not run: canonical backend tradeshow identifiers, exact loading feedback, future option behavior and ID-level reconciliation for duplicate-looking rows without a reliable UI mapping. These gaps are not defects by themselves. The approved AND semantics and URL/reset scenarios were executed successfully; no ATT-07 write case was run.

## CDB-ATT-08 — Sort order

Priority: P2. Status: user approved the documented read-only sorting cycle and record-preservation scenarios for automation. Four ATT-08 tests passed; the full read-only regression passed 39/39. See [sorting exploration](../exploration/attendees-search-exploration-20261221.md#att-08-sorting-blocker-follow-up) and [execution report](../results/2026-12-21T07-08-45-026Z-cdb-attendees/att08-execution-report.md).

Prerequisites: approved read-only CDB account; actual HTTP 200 GET `/api/contacts`; dynamically chosen authorized records; all-page displayed-row collection under identical search/filter conditions. Capture the original row sequence and full eight-column multiset before sorting. Register request/response and console/failure listeners before actions, and block non-read methods. Keep raw contact values in memory and sanitize evidence. Do not use email or name alone as a unique record identifier.

Proposed cases:

| ID | Action | Observed result to review as a proposed expectation |
| --- | --- | --- |
| ATT-08-01 | Inspect First Name header, sort button and `aria-sort`; click repeatedly. | The only observed cycle was `none → ascending → none`; no separate descending control or state was found. Confirm the required cycle before classifying missing descending as a defect. |
| ATT-08-02 | Compare every page before sorting, after the first click and after clearing sort. | `aria-sort=ascending` agreed with ascending first names across all pages; the second click restored the exact original row sequence. Complete displayed-record multiplicity remained constant. Confirm comparison rules before asserting a particular locale/case order. |
| ATT-08-03 | Repeat under dynamically chosen search-only, tradeshow-only and combined conditions. | Each sampled set sorted ascending, preserved its full displayed multiset and returned to its pre-sort sequence after clearing sort. Do not hardcode sampled counts, page size or option labels. |
| ATT-08-04 | Apply, change and clear search/tradeshow conditions while ascending is active. | `aria-sort=ascending` remained set in sampled transitions. Product confirmation is required before treating persistence as expected behavior. |
| ATT-08-05 | Inspect authorized duplicate first names and any empty/null, Unicode or unusual-case fixtures. | A duplicate-name group existed and retained every row, but its tie order changed. Tie-break, null placement and locale/case rules remain unconfirmed; missing fixture branches are blocked. |

API/evidence: GET `/api/contacts` supplied the source dataset. No sort endpoint, sort direction parameter or sort-triggered API request was observed; the explored behavior is consistent with client-side sorting. Capture actual request method/path/status/schema when traffic occurs, `aria-sort`, sanitized sequence/multiset outcomes, page counts and relevant errors. No mocks are planned. Stop on an unexpected write request or data change.

Blocked / not run: descending requirement; duplicate-name tie break; complete locale/case/Unicode comparison; sort persistence while changing filters; empty/null and unusual-case fixture branches. ID-level reconciliation is unavailable for visually indistinguishable rows. Missing descending is **not a confirmed defect**. Applicable ASCII-only subsets passed ascending checks; the live unfiltered set retains a blocked collation assertion while its cycle and record checks passed. Do not create or modify attendee records to fill coverage gaps without separate authorization.

## CDB-ATT-09 — Pagination boundaries

Priority: P1. Status: user approved the read-only boundary and reset scenarios for automation. Three ATT-09 tests passed; the full read-only regression passed 42/42. See [pagination exploration](../exploration/attendees-search-exploration-20261221.md#att-09-blocker-resolution-follow-up) and [execution report](../results/2026-12-21T07-21-18-482Z-cdb-attendees/att09-execution-report.md).

Prerequisites: approved read-only CDB account; actual HTTP 200 GET `/api/contacts` with `contacts,total,companies,tags,tradeshows,source`; enough authorized records for multiple pages. Reset search, tradeshow and sort before independent cases. Register request/response and console/failure listeners before navigation. Block non-read methods. Wait for table, selected filter, URL and current-page state to settle before collecting rows. Keep raw attendee data in memory.

Proposed cases:

| ID | Action | Observed result to review as a proposed expectation |
| --- | --- | --- |
| ATT-09-01 | Discover current-page indicator, total pages, total records and page size from live UI/API. | The sample showed Previous, Next and context-dependent numbered buttons; dedicated First/Last buttons were absent. Derive page size and last-page remainder dynamically. Eight rows appears in current client code (`Math.ceil(es.length/8)`) but is not an approved product requirement. |
| ATT-09-02 | From page 1, traverse Next through the last page; use Previous and available numbered first/last-page buttons. | Previous was disabled on the first page and Next on the last; direct numbered navigation and last-page remainder worked in MCP. Do not require dedicated First/Last buttons unless specified. |
| ATT-09-03 | Collect every page and reconcile against the same complete contacts response. | Compare all eight displayed fields as a multiset, preserving visually identical rows. Each row must map to a source record and complete displayed multiplicities must match. Report uniquely mapped IDs separately; do not use email or name alone as an ID. |
| ATT-09-04 | Dynamically select each enabled nondefault tradeshow; navigate to its last page, enter a generated no-match query, clear search, then select the default option. | Sampled filters matched source memberships; no-match reset to page 1 with zero rows; Clear search retained the selected tradeshow; default selection restored page 1. **Reset semantics require product confirmation.** |
| ATT-09-05 | Exercise single-page and empty results using existing authorized data. | Check control boundary states and displayed/source counts where suitable fixtures exist. Exact page-size and single-record branches remain blocked until suitable authorized sets are found. |

API/evidence: actual GET `/api/contacts` supplied the full source array. Pagination and local search actions produced no page/offset/limit request or pagination-specific response in the explored windows, supporting frontend pagination for those scenarios. Record actual method/path/status/schema if traffic occurs; do not invent server pagination. Capture sanitized page numbers, derived sizes/counts, multiset outcomes, control states, errors and safe screenshots. No mocks are planned; stop on unexpected writes or dataset changes.

Blocked / not run: a fixed page-size requirement and any requirement for dedicated First/Last controls remain unconfirmed; exact page-size and single-record fixtures are unavailable; positive-search and active-sort pagination combinations are separate pending coverage. Two visually identical rows mapped to two distinct API IDs in exploration, so **ID-level missing/duplicate detection for those rows remains blocked** until a stable UI ID or reliable mapping exists. Displayed-value multiset, boundary, filtered, single-page and empty-result scenarios passed. No defect is confirmed by the earlier exploration timing error.

## CDB-ATT-10 — Add form and safe dismissal

Priority: P1.

Steps / test data: Open Add attendee; inspect labels, required fields, buttons, focus, close/cancel; do not Save.

Expected / requirement basis: Observed field types/maxlength attributes retained; dismissal sends no write.

Dependencies / blockers: Container semantics, buttons and dismissal not yet confirmed.

API/evidence: register response capture before actions; compare sanitized status/business result with UI. For read-only actions monitor writes and abort unexpected submissions. Preserve errors and distinguish mocked vs actual evidence.

## CDB-ATT-11 — Client field boundaries

Priority: P1. Status: the user approved expanded read-only browser validation. The existing ATT-11 test and four new guarded Save cases passed; full Chromium read-only regression passed 46/46. See [ATT-13 form exploration](../exploration/attendees-search-exploration-20261221.md#cdb-att-13-negative-and-duplicate-save-read-only-exploration) for the shared browser constraints and [ATT-11 execution report](../results/2026-12-21T07-53-08-392Z-cdb-attendees/att11-execution-report.md). ATT-11 does not establish a backend rejection contract.

Prerequisites: approved CDB Staging read-only account; form opened from Add attendee; all non-read methods blocked before transmission. Register request/response, console and failure listeners before actions. Generate controlled local values without submitting a valid form. Cancel and verify the form closes; never create or modify a record for this case.

| ID | Local input and steps | Observed frontend behavior / proposed assertion |
| --- | --- | --- |
| ATT-11-01 | Leave First name and Email empty; inspect declared attributes and HTML validity. | Both are required and return `valueMissing`. Current script covers this without Save. |
| ATT-11-02 | Enter whitespace-only First name and malformed Email separately; inspect validity and attempt visible Save only while the write guard is active. | First name pattern `.*\\S.*` returns `patternMismatch`; Email type returns `typeMismatch`. In MCP, browser validity prevented POST and retained values for correction. Current script covers malformed Email locally, but not whitespace-only First name or attempted Save. |
| ATT-11-03 | Enter non-letter or incorrect-length Country values and inspect validity. | Country is optional, `maxlength=2`, pattern `[A-Za-z]{2}`; sampled `P1` returned `patternMismatch`. Do not infer a canonical country-code list or server rule. |
| ATT-11-04 | Generate 99/100/101 characters for First name, Last name, City and State; 149/150/151 for Email; 1/2/3 for Country. Compare typed and retained lengths, and inspect declared limits. | Observed HTML `maxlength`: 100 for name/city/state, 150 for Email, two for Country. Current script checks attributes and typed truncation at each adjacent length. These are client input limits, not proven backend limits. |
| ATT-11-05 | With controlled browser-invalid values, confirm form stays open, entered values remain correctable, no request reaches `/api/contacts`, and Cancel closes the form. | MCP verified this for four invalid scenarios. Automate only with the non-read route guard and no bypass of browser validation. |

Evidence and safety: capture only sanitized field names, generated lengths, validity flags, request method/path/status if any, and safe screenshots with input values masked. No actual negative POST, backend response, or mocked rejection is part of ATT-11. The existing boundary test was preserved and passed separately from the four new cases; historical results remain unchanged.

Blocked / not run: server-side validation and rejection messages/statuses; exact user-facing validation text where not captured; country-code semantics and duplicate rules. ATT-13 owns any separately authorized negative Save exploration. A new write budget would be required for a real POST, including one expected to fail.

## CDB-ATT-12 — Save success and actual API

Priority: P1. Status: manual MCP exploration verified the Save contract, and the Playwright `@write` test passed in one separately authorized Chromium run on 2026-12-22. The first automated run on 2026-12-21 remains failed before Save; its result was not overwritten. The user now grants standing authorization for ATT-12 in routine **local Chromium** runs; CI and other browser projects still exclude `@write`. This configuration change was verified by discovery only and did not execute Save. See [exploration](../exploration/attendees-search-exploration-20261221.md#att-12-authorized-one-write-execution), [historical sanitized MCP evidence](../results/2026-12-21-att12-mcp/sanitized-evidence.json), [historical traceability](../results/2026-12-21-att12-mcp/created-qa-attendee.json), [successful execution report](../results/2026-12-22-att12-write-02/execution-report.md), and [standing-authorization review](../results/2026-12-22-att12-standing-authorization-review.md).

Execution gate: local ATT-12 runs use the standing authorization documented in AGENTS.md. Confirm the approved CDB Staging target and configured approved account; generate one fresh unique synthetic attendee using `@test.com`; derive any Company choice from currently enabled options and obey the form's observed length/pattern constraints. The one-post route guard permits at most one POST `/api/contacts` in the sole Chromium ATT-12 case per local run. The run ID is generated automatically unless a fresh one is supplied, and reuse of a completed run ID is blocked. Record the generated synthetic values, run ID and returned record ID for traceability. Retain successful QA records in Staging; cleanup is not required. No retries, repeat writes, CI write run, or existing-record edits/deletes are authorized.

| ID | Step | Verified contract / proposed automated check | Risk |
| --- | --- | --- | --- |
| ATT-12-01 | Read GET `/api/contacts`, inspect Add attendee form and derive valid synthetic fields. | Form has required First name and Email; optional Last name, Company, City, State and Country. Browser attributes are documented in ATT-11; validate locally before Save. Capture pre-write record IDs/count without logging raw attendees. | Read-only. |
| ATT-12-02 | Register exact host/path/method request and response listeners and a one-request write guard **before** clicking Save. Submit once only after all prerequisites pass. | Observed actual JSON POST `/api/contacts` with `first_name,last_name,email,company,city,state,country`; HTTP 201 response contained a new `id` and the submitted fields plus `tradeshows,name,tags,color`. Compare sanitized payload mapping and response fields. No automatic retry after failure or timeout. | Permanent write; one request maximum per standing-authorized local run. |
| ATT-12-03 | Inspect immediate UI state and perform a fresh authorized GET `/api/contacts`. | In MCP, form closed and route stayed `/contacts`; the captured alert text was empty, so a specific success message is **unconfirmed**. Fresh read found exactly one record with the returned ID, matching every submitted field; source total increased by one. This proves API/read persistence, not direct database state. | Read-only after the one write. |
| ATT-12-04 | Compare before/after IDs and search the new record by its generated data, using returned ID as identity. | Exactly one intended new ID should appear and no existing record should change. Email alone is not unique under the confirmed ATT-13 rule. Keep screenshots masked or cropped to non-personal feedback. | Read-only after the one write. |

Stop conditions: if Save fails, times out, returns an unexpected business result, or creates an unexpected record, preserve sanitized evidence and perform only read-only investigation. Count every transmitted POST against the budget, including a rejected request. Do not retry, submit another attendee or infer rollback. Mocked UI checks, if later approved, must intercept before Save and be labeled MOCKED; they cannot establish the real persistence contract.

Blocked / not run: no specific success-message assertion is supported by the captured alert. The local config includes this ATT-12 `@write` case once in Chromium, excludes other write cases and excludes all writes in CI. The test checks target/account/browser, fresh run ID and zero retries before opening the form. Cleanup is **not** a blocker. The earlier [run `2026-12-21-att12-write-01`](../results/2026-12-21-att12-write-01/execution-report.md) remains failed before Save. After [three consecutive read-only baseline checks](../results/2026-12-22T00-56-50-311Z-cdb-attendees/att12-read-helper-validation.md), the separately authorized [run `2026-12-22-att12-write-02`](../results/2026-12-22-att12-write-02/execution-report.md) passed in Chromium with one HTTP 201 POST and fresh-read persistence. That historical run's budget was exhausted; the present standing authorization applies prospectively to new local runs. This configuration update did not execute Save.

## CDB-ATT-13 — Duplicate-email acceptance and negative Save

Priority: P1. Status: MCP exploration complete for browser validation and one **positive** duplicate-email Save; no ATT-13 automation or runner test has been executed. The historical bounded exploration stopped after one submitted request created a record. Its remaining four slots are not standing authorization. See [exploration](../exploration/attendees-search-exploration-20261221.md#att-13-authorized-bounded-negative-exploration) and [sanitized actual API evidence](../results/2026-12-21-att13-mcp/sanitized-evidence.json).

Prerequisites for read-only cases: approved CDB Staging account, fresh GET `/api/contacts`, form inspection and a route guard that aborts every non-read request before transmission. Use controlled synthetic values; retain no raw personal data in screenshots or logs. The existing QA fixture is identified by its recorded API ID, never by email alone.

| ID | Scope and steps | Expected result / requirement basis | Write risk |
| --- | --- | --- | --- |
| ATT-13-01 | Inspect empty First name and Email, whitespace-only First name, malformed Email and invalid Country; click visible Save once per local scenario with a non-read guard. | Observed HTML validity: `valueMissing`, `patternMismatch` or `typeMismatch` as applicable. Form remained open with values available for correction; zero POST requests. These are frontend observations, not a backend rejection contract. | Read-only while guard is active. |
| ATT-13-02 | Check declared max lengths using 101-character First name, 151-character Email and three-character Country, without submitting. | Browser retained at most 100, 150 and two characters respectively in MCP. These are declared input restrictions, not proven server limits. | Read-only. |
| ATT-13-03 | In a separately authorized write execution, use the retained QA fixture email with distinct valid synthetic attendee data; capture before/after datasets and the single Save request. | **Confirmed business rule:** duplicate emails are allowed. Observed JSON POST `/api/contacts` returned HTTP 201 and a distinct record ID; fresh GET found both IDs sharing the email and one new matching record. Treat as positive validation, not a defect. | Permanent write; `@write`, one-request budget and no retry required. |
| ATT-13-04 | Explore exact duplicate and seven backend-invalid submissions using an authenticated APIRequestContext and one fresh baseline before and after each POST. | Current approved rule: completely identical information must return HTTP 409, create no record, preserve total and leave existing records unchanged. Seven other negative samples expect HTTP 422. The earlier 409 observation now meets the revised rule; D01 is closed. | Exploration complete; historical 8/8 POST budget exhausted. New automation execution needs fresh authorization. |

For any newly authorized submission, register request and response listeners before Save, allow only the specified POST target, count every transmitted request against that execution's budget, capture sanitized payload/status/body and UI feedback, then compare a fresh contacts read by returned ID. Stop all further writes if a negative case creates a record, or if a request fails or times out; never retry automatically. Retain generated QA records under the approved Staging policy; cleanup is not required. Do not edit or delete existing records.

Blocked / not run: any new Save requires separate authorization and budget; duplicate full-attendee and server-side validation rules are unconfirmed; actual negative API response contracts and rejection mocks remain unavailable. Duplicate-email acceptance is resolved and is neither a defect nor an unresolved requirement.

ATT-13-04 preflight update (2026-12-22): the user supplied a maximum eight-POST budget and proposed outcomes for identical information, empty First name, empty Email, malformed Email, invalid Country, excessive field length, missing required JSON properties, and invalid data types. These outcomes are **proposals pending explicit business-rule confirmation**, not approved expectations; the existing plan had marked them unconfirmed. The documented 100/150/2 character limits are browser attributes until backend limits are approved. A read-only Playwright MCP direct GET `/api/contacts` returned 401 because it lacked the app's authenticated request setup, so it did not yield a current baseline. No POST was sent (0/8), no APIRequestContext negative result exists, and no automation script was generated. See [preflight evidence](../exploration/attendees-search-exploration-20261221.md#att-13-04-backend-validation-preflight--2026-12-22).

Authentication follow-up: a separately authorized single Staging login POST returned HTTP 200, after which an authenticated APIRequestContext GET `/api/contacts` returned HTTP 200 and parseable JSON. Its `contacts` array and `total` both contained 75 records; every ID was present and unique. The baseline method is validated, but each later scenario still requires a fresh read. No contacts POST was sent; the ATT-13-04 budget remains 0/8 used. See [authenticated read evidence](../exploration/attendees-search-exploration-20261221.md#att-13-04-backend-validation-preflight--2026-12-22).

After the rule confirmation, use one request per approved scenario, at most eight total and no retries. Capture a fresh baseline of ID-keyed records and count before each POST, submit controlled synthetic `@test.com` data, capture sanitized request/status/body/message, then perform a fresh GET to compare new IDs, count, submitted fields and unchanged existing records. An identical-information acceptance requires a distinct new ID; each rejection requires no new ID and unchanged existing records. Stop all remaining writes on an unexpected creation, failure or timeout. Record actual versus approved result without assuming a status code or message. Retain any created QA records. This is an exploration procedure, not approval to generate or execute Playwright Test automation.

ATT-13-04 historical API exploration result (2026-12-22): at that time the user approved acceptance of identical information and backend maximum lengths of 100 for First/Last Name, City and State; 150 for Email; and 2 for Country. The authenticated APIRequestContext run [2026-12-22-att13-04-api-mxy4w9zs](../results/2026-12-22-att13-04-api-mxy4w9zs/sanitized-evidence.json) consumed **8/8** authorized contacts POSTs, with fresh GET before and after each and zero retries. Seven sampled negative cases returned HTTP 422 with field-specific `detail` messages and zero new/removed/changed IDs. The identical seven-field QA fixture POST returned HTTP 409 with `detail` reporting an attendee with the same first name, last name and email; no new ID appeared. Under the former acceptance rule this was filed as potential defect **CDB-ATT-13-04-D01**. The initial GET baseline was dynamically 75 records, not a hardcoded fixture count. All response evidence is ACTUAL, not mocked. No automation script was generated or run during that exploration. The revised requirement and D01 closure are recorded below.

Historical automation planning status: the seven verified backend rejection shapes needed isolated, guarded, budgeted cases under new authorization; each rejected POST still counted against the budget. The original plan retained an exact-duplicate acceptance assertion as a potentially failing requirement test. That expectation was subsequently revised below. Follow-up API exploration for untested Last Name, Email, City, State and Country length boundaries, omitted Email, and other wrong types remains separately blocked by exhausted budget. The captured sanitized response summary includes the top-level `detail` key and messages; nested error-object schema remains unconfirmed. ATT-13 frontend and duplicate-email findings remain unchanged.

Historical implementation update: the user approved implementing the eight explored ATT-13-04 cases in `attendees.spec.ts`. All were tagged `@write`; the seven sampled invalid payloads asserted HTTP 422 and the observed `detail` message, while the initial identical-attendee implementation asserted HTTP 201 and a new ID under the former rule. That assertion has been revised below. Each case performs fresh authenticated GETs before and after its single POST and checks existing IDs/records for changes. The run-specific `CDB_ATT13_WRITE_AUTH=approve:<CDB_ATTENDEES_RUN_ID>` and `CDB_ATT13_WRITE_BUDGET=8` gate enables only ATT-13-04 in Chromium, excludes ATT-12 from that run, and reserves a per-case write slot before transmission. CI, other browsers, retries and repeat execution remain blocked. Synthetic payload values are generated at runtime; metadata saved for an authorized run omits raw attendee values and IDs. The 100/150/2 limits for untested fields, missing Email and other wrong types remain documented follow-up coverage, not automated claims.

Validation only: TypeScript completed with no errors and gated discovery listed eight ATT-13-04 cases in Chromium. No ATT-13-04 test or contacts POST was executed during implementation. The historical API exploration budget remains exhausted; a new explicit eight-request execution authorization and fresh run ID are required before running these tests. The existing plan text above records the earlier planning state and is retained as history.

Requirement revision — completely identical attendee information: the business owner changed this one case from acceptance to rejection. Current expected API result is HTTP **409 Conflict** with the observed duplicate `detail` message. A fresh GET must show zero new IDs, unchanged total, and zero removed or modified existing records. The test no longer requires a returned new ID or persisted duplicate. **CDB-ATT-13-04-D01 is closed as no longer a valid defect** because the earlier 409 result now agrees with the revised requirement. The prior exploration and any historical test result remain evidence of what occurred under the earlier expectation; they are not rewritten. Duplicate email with different attendee information stays an accepted HTTP 201 scenario under ATT-13-03. The other seven ATT-13-04 cases and their HTTP 422 expectations are unchanged. The revised script has not been executed; the ATT-13-04 write gate and new-budget requirement remain in force.

Standing local execution update: the user now authorizes all eight ATT-13-04 scenarios during routine local Attendees testing. The config generates a fresh Run ID for each Playwright invocation and shares it through config metadata and the worker environment; no manual `CDB_ATT13_WRITE_AUTH` or `CDB_ATT13_WRITE_BUDGET` setting is needed. The Chromium project includes ATT-13-04 by default and excludes ATT-12; `CDB_ATTENDEES_WRITE_CASE=att12` selects the separate ATT-12 standing case instead. CI and other browsers exclude writes. Each ATT-13-04 case reserves one exclusive `.slot` before its sole POST, for at most eight contacts POSTs per run, with one worker and zero retries. A run-wide `.stop` marker blocks later cases after an unexpected data change, failure or uncertain POST result. New invocations use new IDs, while historical slots and results remain untouched. The approved Staging URL/account checks, fresh reads, HTTP 422/409 assertions and record-integrity checks remain in place. This update did not execute a test or send a POST.

Default-command configuration repair: an offline, no-browser probe showed that Playwright re-imported the Attendees config in a worker and the old top-level generator produced a second Run ID there. The config now generates a new ID in the runner and reuses that inherited ID in workers; a follow-up probe confirmed runner/worker equality. The historical ATT-13-04 authorization error combined all gate failures in one message, so its exact failing predicate was not recorded. The gate now reports specific failures for target, account, Run ID, project, worker count, retry/repeat state and ATT-12 selection without exposing credentials. The npm command already selected the correct Attendees config and needed no change. Offline `npm run test:cdb-attendees -- --list` discovered 243 cases: 55 Chromium (including all eight ATT-13-04), and 47 each in Chrome, Edge, Firefox and WebKit; no ATT-13-04 case appeared outside Chromium and ATT-12 was excluded in default mode. TypeScript passed. No attendee POST was sent during this repair.

Identical-fixture resolution update: the fixed historical `created-qa-attendee.json` path is unavailable in the current workspace and is no longer used by ATT-13-04. For the identical-information case, configure `CDB_ATT13_APPROVED_QA_IDS` with API IDs of previously authorized synthetic QA attendees only. The test looks up those IDs in its fresh authenticated GET `/api/contacts` baseline, accepts only a complete string-valued record with an `@test.com` email, and derives all seven POST fields from that selected record. It does not infer authorization from email alone or create a fallback record. If no configured ID maps to an eligible current record, the case is SKIPPED with a descriptive reason before reserving a `.slot` or sending a contacts POST. The 409 message, no-creation, unchanged-total and existing-record integrity assertions remain unchanged. Other ATT-13-04 scenarios, standing authorization, eight-request cap and stop marker are unchanged. This implementation was validated without sending a contacts POST.

Current fixture preparation and default execution: the local Chromium run now includes ATT-12 before ATT-13-04, using their separate one-POST and eight-POST limits. ATT-12 generates a unique `@test.com` address and verifies its fresh-read record by both email and returned API ID. Only after all Save assertions pass does it place the QA record in worker memory. The identical-information case copies all seven fields from that verified record and checks it against a fresh GET before its one POST. ATT-14 uses the same verified record for read-only Edit and Cancel, and skips in browser workers without it or when the generated email no longer identifies a single row. No historical JSON file, persistent fixture registry, manual attendee ID, or manual Run ID is needed for these cases. Existing response, persistence, 409/422, no-change, request-budget and stop-marker assertions remain in place. CI and non-Chromium projects exclude writes; regular read-only cases remain available across browsers. This code update has not transmitted a POST.

ATT-12 read-helper correction and read-only validation: `loaded()` no longer parses the browser response tied to `/contacts` navigation, which had produced a Chromium `Network.getResponseBody` protocol error. It separately verifies the browser GET status and visible Attendees heading, then fetches and parses the dataset through the authenticated browser context's APIRequestContext. Login setup waits for `/dashboard` and the Attendees workspace link before navigating. Existing HTTP 200, schema, total, ID, API annotation and UI assertions remain. ATT-14 reload uses an APIRequestContext GET after browser status confirmation for the same reason. TypeScript passed, and the targeted [read-only execution](../results/2026-12-22-att12-read-helper-validation.md) passed three GET baselines in Chromium. No Save or attendee POST was run; the permanent write assertion still awaits actual execution evidence after this code change.

Cross-browser discovery correction: local project `grepInvert` rules had silently removed exactly nine cases from Chrome, Edge, Firefox and WebKit: ATT-12 Save plus the eight ATT-13-04 backend validation scenarios. The npm command and test definitions already contained those cases. The project filters were removed; all five browsers now discover the same 56 cases. The nine write cases remain authorized to transmit attendee POSTs only in Chromium and report Skipped with an explicit browser-scope reason in other projects. This preserves the one-POST ATT-12 and eight-POST ATT-13-04 limits, request guards and zero retries. CI still excludes `@write` cases by global policy. TypeScript passed; offline discovery found 56 per browser (280 total), and targeted Chrome ATT-12/ATT-13 skip checks produced two Skipped results with no attendee POST. No Chromium write test was executed for this change.

Cross-browser write preparation (pending budget approval): browser-specific write skips and runtime project checks have been removed. Each browser project now generates its own synthetic attendee and uses a project-specific results/screenshot directory while retaining the shared Run ID. ATT-13 uses its own project-specific reservations; a run-wide ledger separately caps ATT-12 at **one** POST and ATT-13 at **eight** POSTs across all projects, with a global stop marker for unexpected or uncertain outcomes. Individual browser selection can use the existing limits. A default five-browser execution of all nine write cases would require **five ATT-12 creations plus forty ATT-13 submissions, 45 contacts POSTs total**. Those larger budgets are not authorized yet; the ledger reports a clear Blocked error once a current limit is exhausted. Do not claim full cross-browser write execution until the owner approves limits of five and forty or a narrower reviewed run. TypeScript and offline discovery passed with 56 cases per browser; no attendee POST was sent during this preparation. CI continues to exclude `@write` cases.

Budget decision: the user chose to **keep the existing limits** of one ATT-12 and eight ATT-13 contacts POSTs per Playwright execution. No five-browser budget increase was made. Consequently, all five projects discover the same 56 cases and each browser can be selected for a separate bounded run, but a single default multi-browser execution cannot transmit all 45 potential attendee POSTs. Once the shared ledger reaches either limit, later write cases fail with a clear Blocked budget message before transmission. Do not split one default run into multiple invocations to evade the approved per-execution limits. No write test was executed during this configuration update.

Read-only console investigation: the prior Firefox baseline failure had a generic `No console errors` assertion with no recoverable message. `monitorReadOnly()` and `boundarySearch()` now include sanitized console text, browser and source location in failure evidence while retaining zero-error assertions. The instrumented Firefox run captured zero console errors but identified `NS_BINDING_ABORTED` cancellations of non-API GET fetches/scripts during repeated navigation. The monitor records those separately and continues to fail on actual API/network failures or console errors. Two subsequent targeted Firefox read-only runs passed; no Save, Edit or attendee POST ran. See [investigation result](../results/2026-12-22-att12-firefox-console-investigation.md). Do not classify the unrecovered historical console message as a confirmed application defect.

Authentication configuration simplification: `CDB_USERNAME` is now the only configured account name for Attendees. The redundant second username entry and equality comparison were removed from the local environment template, ignored `.env`, ATT-12 and ATT-13-04 write gates. Both gates still require a nonempty `CDB_USERNAME` and `CDB_PASSWORD`, the exact approved Staging origin/root path, fresh Run ID and existing write limits. No Save, Edit, API assertion or browser project was removed. TypeScript and discovery were checked without executing a write.

Offline verification: two consecutive `playwright test --list` invocations generated distinct Run IDs (`2026-12-22T07-22-52-782Z-95863999-6422-4949-bf09-0b0f3d111385-cdb-attendees` and `2026-12-22T07-22-56-002Z-8b06e109-99a4-4465-a437-c707180da252-cdb-attendees`), and each discovered the same eight ATT-13-04 Chromium cases. A separate ATT-12 selection discovered only its one write case; CI discovery found zero ATT-13-04 cases. TypeScript validation passed. These were discovery checks only, with no browser test execution or POST request.

## CDB-ATT-14 — Existing attendee action safety

Priority: P2.

Steps / test data: Inspect Edit accessible name and form opening only after authorized record inspection; cancel.

Expected / requirement basis: Correct fixture opens and closes without persistence.

Dependencies / blockers: No changes to existing records authorized; exclude final edit/delete/send.

API/evidence: register response capture before actions; compare sanitized status/business result with UI. For read-only actions monitor writes and abort unexpected submissions. Preserve errors and distinguish mocked vs actual evidence.

## CDB-ATT-15 — Responsive accessibility and resources

Priority: P2.

Steps / test data: Inspect 1440×900 and 390×844 loaded list/form; keyboard search/filter/sort/pages, inspect table scroll and logos.

Expected / requirement basis: Controls reachable, named and not unintentionally clipped; no document overflow at sampled sizes.

Dependencies / blockers: Real-device/cross-browser and image decorative intent unverified. No media controls applicable.

API/evidence: register response capture before actions; compare sanitized status/business result with UI. For read-only actions monitor writes and abort unexpected submissions. Preserve errors and distinguish mocked vs actual evidence.

## CDB-ATT-16 — Failure, loading and permissions

Priority: P1.

Steps / test data: After read contract confirmed, simulate browser-local failures; compare roles using approved fixtures.

Expected / requirement basis: Document exact loading/error/recovery and access behavior; label mocks.

Dependencies / blockers: BLOCKED pending error/role requirements; no invented endpoint or permission model.

API/evidence: register response capture before actions; compare sanitized status/business result with UI. For read-only actions monitor writes and abort unexpected submissions. Preserve errors and distinguish mocked vs actual evidence.

Approval recorded: user approved the plan on 2026-12-21 and subsequently authorized proceeding with resolved read-only cases. Review unresolved expectations before implementing dependent cases; actual writes still require separate explicit authorization and the documented prerequisites. Execution status is recorded above and in the linked report. Report blocked/not-run independently from passing/failing cases.

### ATT-07 follow-up clarification — 2026-12-21

Status: proposed; the MCP follow-up is incomplete and no new test execution is authorized. Before implementation, dynamically inventory enabled dropdown options and identify the empty-valued default. Register request/response listeners before each selection/search action; capture URL query parameters, any actual GET/response, status, schema and tradeshow value mapping. Choose existing authorized fixture records for name, email, company and location terms. For every option, verify standalone records, each search combination, no-match, switching options, Clear search and Clear filters after the URL and table stabilize. Reconcile every paginated UI row with the applicable API data as a multiset, preserving duplicate-looking records and normalizing display placeholders. Explicitly test AND versus OR with fixtures where the two models predict different sets. Record loading/network failures and blocked write attempts. Keep raw contact values out of artifacts. The latest preliminary counts are inconclusive because the collection did not wait for settled URL/filter state; do not treat them as defects or expected totals. Product approval of combined semantics and reset behavior is pending.

### ATT-07 settled MCP evidence and proposed assertions — 2026-12-21

Latest [settled exploration](../exploration/attendees-search-exploration-20261221.md#cdb-att-07-settled-mcp-validation) supersedes preliminary inconsistent counts. Proposed implementation, pending product confirmation: dynamically enumerate all enabled options; confirm default empty value and unfiltered results; compare every option's complete paginated displayed multiset with actual GET /api/contacts records selected by that option's tradeshow value. For each nondefault option choose existing authorized records for name, email, company and location queries. Check matching intersection, a discriminating OR counterexample, no-match, direct option changes, Clear search and Clear filters. Register response listeners before actions; record URL parameters, actual API method/path/status/schema and failures. Do not invent a dedicated filter endpoint. Block non-read requests, sanitize evidence and preserve duplicate-looking rows. Settled MCP observations support AND behavior, but that remains an unapproved expectation. No new automation scripts or runner execution until this amendment is confirmed and approved.

### ATT-08 sorting amendment — proposed

MCP observed `none → ascending → none` across two clicks, repeating on further clicks; descending was not observed. Product owner must confirm the required sort cycle, comparison locale/case rules, null placement and duplicate-name tie break before assertions or defect classification. Future approved test should dynamically capture all source contacts and displayed rows/identifiers, register API listeners before clicks, traverse every page, compare complete record multisets, verify `aria-sort` and direction, and repeat under active search and tradeshow filters. The present fixture lacks null and Unicode names. No dedicated sort API request was observed; do not invent one. Keep non-read routing blocked and evidence sanitized.

### ATT-09 pagination amendment — proposed

MCP observed nine unfiltered pages for 69 records, with eight rows on pages 1–8 and five on page 9. This is fixture data, not an approved fixed page size. Proposed test: dynamically derive total/page size from the actual authorized GET `/api/contacts` body and displayed page controls; register response listeners before each action; traverse Next to the last page, Previous back one page, and numbered first/last buttons when present; assert boundary disabled states and multiset preservation across all pages. Do not require dedicated First/Last controls without a product rule. Repeat under search, tradeshow and active sort, including changed/reset filters. Use unique UI identity where available; email alone is not unique in this fixture. Mark exact page-size, single-record and ID-level cases blocked until suitable data/mapping exists. No page/offset/limit API query or pagination-specific response was observed; do not invent server pagination. Confirm reset and page-size requirements before implementing new assertions. Keep non-read routing blocked and evidence sanitized.

### ATT-09 blocker disposition — proposed

Proceed after approval with independently verified boundary, page-count, last-page, numbered navigation, filter/search reset and displayed-value multiset scenarios. Infer page size dynamically from the current dataset/UI; do not assert eight as a requirement despite current client code using `/8`. Compare the full displayed-field multiset against the same initial API dataset, preserving duplicate-looking rows. For ID-level checks, uniquely map only the 67 rows whose full displayed composite has exactly one API candidate; mark the two indistinguishable rows blocked until the UI exposes an ID, a details link provides one, or an authorized unique fixture is supplied. Do not use email/name alone. Add positive-search and active-sort pagination cases after their requirements are confirmed. Register response listeners before actions, report actual GET traffic and absence of page/offset/limit requests, and retain the read-only write guard. No scripts or runner tests authorized by this exploration amendment.

### ATT-08 blocker disposition — proposed

Preserve the verified `none → ascending → none` observation. Product approval is required to decide whether descending should be available and whether sort state should survive search/filter changes; do not classify a defect yet. After approval, automate complete paginated sequence/multiset comparisons using the authorized contacts response, including search-only, tradeshow-only and combined states. Compare the order before sorting, after ascending, and after clearing sort; verify `aria-sort` at each step and inspect for actual API calls. Treat duplicate-name tie order as unresolved until a rule is supplied. Mark null/empty, Unicode and all-uppercase/lowercase cases blocked until authorized fixtures exist. Never create records to satisfy these branches without separate write authorization. Keep evidence sanitized and non-read requests blocked.

### ATT-12 read-only gate update — 2026-12-21

Historical preauthorization gate: before the approved 2026-12-21 creation, Save was blocked and only read-only form inspection occurred. Subsequent authorized exploration established the actual Save endpoint, response and fresh-read persistence. The current gate is a new per-execution write budget; the previous budget is exhausted. The approved retention policy removes cleanup as a prerequisite. Generate unique valid `@test.com` data, record the synthetic values and returned ID for traceability, and never retry a failed or timed-out write automatically. This historical inspection did not authorize automation implementation or execution.

### ATT-12 authorized exploration result and future test gate — 2026-12-21

One authorized manual MCP creation completed; this is exploration evidence, not an automated test pass or standing approval for future writes. Actual contract: JSON POST `/api/contacts`, HTTP 201, returned record fields/ID, form closes, and fresh GET `/api/contacts` shows one matching persisted record. The captured alert was empty; success-message requirement remains unresolved. Response and fresh-read values matched the synthetic submission. Creation budget of one is exhausted. Under the approved retention policy, the successful QA record remains in Staging and cleanup is not required. Its synthetic data and returned ID are recorded in [the traceability record](../results/2026-12-21-att12-mcp/created-qa-attendee.json). Do not repeat creation, delete, or modify records under the exhausted budget. Future ATT-12 execution requires a newly approved per-execution write budget and fresh unique synthetic data using `@test.com`. Do not automatically retry failed or timed-out writes. Keep `@write` exclusion from routine runs and preserve sanitized evidence.

### ATT-13 read-only findings and execution gate — 2026-12-21

The retained ATT-12 QA record was verified by its recorded API ID in a fresh 70-record GET `/api/contacts` response. Browser-only validity checks covered empty required fields, whitespace-only First name, malformed Email, non-letter Country and declared max lengths. No Save was submitted in this read-only phase; zero write requests were sent. A later authorized submission established the positive duplicate-email result documented below. Separate full-attendee duplicate and other server rejection rules, response schema/status, UI feedback, post-rejection form retention and no-creation checks remain BLOCKED by absent requirements, an actual negative-response contract and a new write budget. Future approved negative cases must count every submitted request, including rejected requests, against a new explicit budget; register listeners before each action; use a fresh read after each attempt; stop on unexpected creation/failure/timeout; never retry automatically. Do not infer backend behavior from HTML validation or invent a mock negative contract. Approved retention policy applies to any authorized QA records; cleanup is not required. No automation implementation or execution is authorized by this exploration.

### ATT-13 authorized exploration result and stop condition — 2026-12-21

Four invalid scenarios were blocked by browser HTML validity with zero requests; form values were retained. The duplicate-email case against the retained ATT-12 QA fixture sent one actual POST `/api/contacts` and returned HTTP 201 with a new record ID. Fresh GET increased contacts from 70 to 71 and found exactly one new record; two QA records share the email. The business owner subsequently confirmed that duplicate emails are allowed, so this is a positive validation scenario with the expected result of two distinct attendee IDs sharing an email. Email alone is not a unique record identifier. Exploration stopped after that creation under the original stop condition; no further negative writes were attempted. One of five requested Save slots was used, but this exploration is closed; do not treat the remaining four as standing authorization for further attempts. The new synthetic QA record is retained and recorded in [traceability](../results/2026-12-21-att13-mcp/retained-qa-record.json). Duplicate full-attendee information and other backend validation rules remain separate and unconfirmed. No rejected backend response contract exists; mocked rejection assertions remain blocked. Future write execution requires a new plan review and explicit bounded authorization. Do not retry, delete, or modify existing records.

### ATT-14 read-only exploration result — 2026-12-21

The retained QA attendee was selected by stable API ID and uniquely mapped to its row using all displayed fields; email alone was not used. MCP confirmed the associated Edit button is visible, enabled and named for the attendee. Opening Edit sent no API request; seven prefilled fields matched the actual GET `/api/contacts` record. Cancel closed the form, reopening retained original values, and a fresh GET found the ID once with its complete record unchanged. No writes or mocks were used. These observations support a proposed read-only ATT-14 regression after plan approval, with dynamically selected authorized QA fixtures, response listeners registered before actions, non-read requests blocked, and sanitized evidence. Do not exercise Save changes, Delete or Send. Changed-then-cancelled fields and role-specific access remain separate unverified cases; no business expectation is invented for them.

### Read-only script review and execution — 2026-12-21

The user requested a plan review and Attendees script update. ATT-03 now reconciles the complete displayed-value multiset across pages against the actual contacts response, preserving duplicate-looking rows. ATT-14 now selects the retained QA attendee by its stored API ID and unique full-field mapping, compares seven prefilled Edit fields, cancels without writes, and verifies the record is unchanged by a fresh read. TypeScript, discovery, targeted ATT-03/14 and the full eight-test Chromium read-only suite passed; see [execution review](../results/2026-12-21T06-09-34-262Z-cdb-attendees/script-update-review.md). ATT-04/06/07/08/09 expanded expectations still await product confirmation, ATT-12/13 require a new write budget, and ATT-16 lacks approved role/error requirements. Do not treat exploratory observations or prior write authorization as approval for routine script execution of those cases.

### ATT-04 approved implementation and execution — 2026-12-21

The user approved the documented positive-search rules for automation in the current request. The script now selects live field-discriminating fixtures from GET `/api/contacts`, checks six independent query variants for each of nine source fields, and validates a dynamically selected shared query spanning multiple pages. The approved oracle trims and lowercases the query and applies substring matching across the documented search fields. All eight displayed columns and record multiplicities are compared with the actual source response. [Execution report](../results/2026-12-21T06-16-29-263Z-cdb-attendees/att04-execution-report.md): ATT-04 10/10 passed; full read-only suite 18/18 passed. Tags, locale/accent, multi-term rules and ID-level mapping remain blocked/not run. Prior exploration and permanent-write budget restrictions are unchanged.

### ATT-06 boundary exploration and proposed test update — 2026-12-21

MCP read actual GET `/api/contacts` (HTTP 200) before 13 independent boundary scenarios. Empty and spaces-only input returned the full source dataset; leading, trailing and surrounding spaces matched the original fixture query. Repeated internal spaces returned no rows for one ASCII fixture. Unicode, punctuation, mixed and 256/512/1,024-character queries were retained without truncation and produced zero rows for this dataset. All displayed-value multisets matched the approved ATT-04 trimmed, case-insensitive substring model; no query-triggered API request, console error, failed request, write or document overflow was observed. Clear search restored the full list. See [exploration evidence](../exploration/attendees-search-exploration-20261221.md#cdb-att-06-whitespace-and-boundary-search-mcp-exploration). Proposed automation remains unapproved: derive fixtures dynamically, reset controls/page per case, compare entered/retained lengths and complete result multiplicities, and stop increasing length on instability. Do not assert a maximum limit from sampled lengths. Internal whitespace, Unicode/locale matching and performance thresholds remain blocked pending product rules and suitable fixtures. No test scripts or runner execution occurred in this exploration.
