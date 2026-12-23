# CDB Attendees proposed test plan — 2026-12-23

Status: **documented read-only UI expectations approved by the user**. Source: [read-only exploration](../exploration/attendees-overview-2026-12-23.md). Attendee-write scenarios remain blocked. The revised plan and affected cases have not been executed.

Functional coverage revision (2026-12-23): [sanitized MCP exploration](../exploration/attendees-functional-follow-up-2026-12-23.md) supplies read-only observations for search, filtering, their combination, empty results, and filtered pagination. The existing suite still provides **UI interaction coverage** for these controls; the functional cases below are **planned, blocked pending approval of expected rules, and not automated or executed**. Sampled behavior is evidence, not a business requirement.

## Requirement reconciliation — user confirmed

Confirmed for the approved read-only scope: use the authorized Staging account, prevent attendee writes, validate the actual contacts GET response and stable IDs, and compare displayed record multiplicities without exposing personal data. These are approved validation and safety checks, not a declaration that every observed UI behavior is a business rule.

The user approved the documented First name `none → ascending → none` cycle; a selected Tradeshow option's value in the `tradeshow` URL parameter; and the observed Add form required flags, types, patterns, and maximum lengths. The user also approved the documented read-only UI expectations, including the listed columns, search input retention, unauthenticated redirect, and pagination boundaries. The corresponding assertions are enabled. These approvals concern the frontend behavior documented here; they do not establish backend validation or canonical Tradeshow identifiers.

Still unconfirmed: search matching and normalization, combined filter semantics, locale/case/Unicode sorting comparison, pagination reset behavior, backend field validation, and reliable UI-to-API ID mapping. Do not classify deviations in these areas as defects without approved expected rules. The affected tests remain unexecuted pending review of this revision.

## Preconditions and shared rules

- Approved CDB Staging target and account; protect credentials and attendee information. Authenticate only within the approved authentication allowance.
- Capture a fresh GET `/api/contacts` baseline; verify HTTP status, response structure, total, and stable IDs. Derive fixtures and expected counts dynamically. Never use email or name alone as record identity.
- Register request, response, console, and network-failure listeners before UI actions. Block unintended writes. Distinguish browser traffic, direct API reads, and mocked responses.
- Use masked screenshots and sanitized result metadata. Start targeted read-only execution with one worker and zero retries after approval; discover scenarios in configured Chromium, Chrome, Edge, Firefox, and WebKit projects.
- Apply the specifically approved read-only frontend expectations above. Other observed behavior remains evidence, not an approved business rule.

| ID | Priority | Objective and steps | Proposed expected result / API checks | Data and risk |
| --- | --- | --- | --- | --- |
| CDB-ATT-01 | P1 | Open `/contacts` without a session; authenticate with approved account; revisit list. | Confirm redirect and authorized access rules. Validate session/login endpoints and statuses from actual traffic. | No attendee write; one bounded auth POST if authorized. |
| CDB-ATT-02 | P1 | Inspect list structure and compare every displayed page against fresh contacts data. | Confirm eight UI columns, controls, record counts, and multiset accuracy; preserve identical rows. | Dynamic contacts baseline; read-only. |
| CDB-ATT-04 | P1 | Search with dynamically derived distinct name, email, company, location, and tradeshow values; clear search. | Confirm approved matching and normalization rules, all-page results, and client/server ownership. Compare complete UI rows to actual data. | Authorized existing records; read-only. |
| CDB-ATT-06 | P2 | Search empty, whitespace, punctuation, Unicode, and controlled boundary lengths. | Confirm input retention, normalization, results, responsiveness, and no console/network errors. Do not infer a maximum from sampled lengths. | Generated queries; read-only. |
| CDB-ATT-07 | P1 | Enumerate enabled Tradeshow options; select each alone and with search; change and clear. | Confirm option mapping, combined logic, URL behavior, counts, and all-page record accuracy. | Dynamic options and contacts; read-only. |
| CDB-ATT-08 | P2 | Toggle First name sort, including with active search/filter and multiple pages. | Confirm approved cycle, indicator, comparison rules, restored sequence, and unchanged record multiset. | Dynamic records; read-only. |
| CDB-ATT-09 | P1 | Navigate first, middle, and last pages; traverse all records; repeat under available filters and searches. | Confirm page-size rule, boundary controls, remainder, reset behavior, and full data reconciliation by stable ID where possible. | Dynamic baseline; read-only. |
| CDB-ATT-11 | P2 | Open Add form; inspect required/type/pattern/length validity; cancel. | Confirm native validation without submitting a valid form; form closes on Cancel and data remains unchanged. | Generated invalid values; read-only guard. |
| CDB-ATT-12 | P1 | Create one unique synthetic attendee, inspect actual Save response, and fresh-read persistence. | Confirm approved API/UI contract, exactly one new ID, matching fields, and no unrelated mutation. | Permanent write; **blocked pending explicit plan and budget approval**. |
| CDB-ATT-13 | P1 | Test approved duplicate and negative Save rules against verified QA-owned data. | Confirm actual backend response contract and unchanged dataset for rejections; stop on unexpected creation. | Potential permanent writes; **blocked pending explicit scenarios and budget approval**. |
| CDB-ATT-14 | P2 | Open Edit for a verified QA-owned record; compare prefilled fields; Cancel; reread. | Correct record opens and remains unchanged after Cancel. Save/Edit submission is outside this plan. | QA-owned fixture required; read-only if available. |

## Approval questions and blockers

1. Confirm search matching, filter combination, locale/case/Unicode sort comparison, and pagination reset behavior before asserting those rules. The approved read-only control checks do not settle them.
2. The documented pagination boundary expectations are approved. Confirm whether the observed eight-row page size is a fixed product requirement and whether UI rows can be mapped to stable API IDs.
3. Approve any Save/negative submission separately with an exact write budget, data policy, and stop conditions. This overview provides no attendee-write authorization.
4. Identify a verified automation-owned QA fixture for Edit/duplicate checks, or keep those cases blocked. Do not select by `@test.com` alone.
5. Confirm responsive viewports and browser availability for the full execution matrix.

## Implemented read-only subset

[Playwright TypeScript suite](../../../tests/cdb/attendees/attendees.spec.ts) covers access redirect, contacts API and list integrity, source-derived search input and Clear, empty/whitespace/punctuation/Unicode/boundary input retention, enabled Tradeshow options and URL selection, First name indicator cycle and record preservation, pagination boundaries and full displayed-record multiset, and Add form native constraints with Cancel. It does not assert unconfirmed search/filter/sort matching rules. ATT-12 and ATT-13 are not implemented because this plan grants no attendee-write budget; ATT-14 remains blocked without a verified QA-owned fixture. Authentication is limited to one approved login POST per execution by global setup; attendee and other non-read requests are blocked. See [implementation review](../results/attendees-read-only-implementation-review-2026-12-23.md).

## Functional coverage to approve

All cases below are **blocked / not run** as automation. Use a fresh authenticated GET `/api/contacts` response with HTTP 200, validated structure, total and unique IDs. Derive query terms and enabled dropdown choices from that response and the live UI. Compare all eight displayed data columns as an exact multiset across every result page; report only expected/actual counts and missing/extra counts. Preserve legitimate identical rows. The UI exposes no verified stable ID per row, so ID-level reconciliation stays blocked. Register browser listeners and a non-read guard before actions. A direct APIRequestContext GET is actual API evidence; client-side actions need not cause another API response.

| ID | Coverage | Priority | Steps and required data | Proposed expected result and approval need |
| --- | --- | --- | --- | --- |
| CDB-ATT-04-F01 | Functional search | P1 | Select field-discriminating existing values for first name, last name, full name, email, company, city, state, country, and individual tradeshow labels. Reset between queries; test whole-field and partial terms where fixtures exist. | Every displayed row and multiplicity equals records satisfying the **approved** matching fields, case and normalization rules. Exact fields/rules are unconfirmed. Mark a missing field fixture blocked, not passed. |
| CDB-ATT-04-F02 | Functional search pagination | P1 | Select a dynamic term with more matches than the observed page size; traverse all pages. | Correct page count, remainder, and exact eight-column multiset under the approved search rule. Query selection must distinguish matching fields where possible. |
| CDB-ATT-07-F01 | Functional Tradeshow filter | P1 | Enumerate each enabled option and label; select each from reset state. Include default All option. | All displayed rows across all pages equal contacts associated with the selected label under an approved mapping; selected value and URL remain consistent. URL value is not assumed to be a backend ID. |
| CDB-ATT-07-F02 | Functional combined filter | P1 | Choose existing search terms with records both inside and outside a selected Tradeshow so AND and OR predict different totals; repeat for name, email, company, and location when discriminating fixtures exist. | Compare every displayed row to the **approved** combination rule. MCP evidence favored intersection in one sampled case; combination semantics remain unconfirmed. |
| CDB-ATT-09-F01 | Filtered pagination | P1 | Use search-only, filter-only, and combined datasets that span multiple pages; navigate Next, Previous and available page numbers. | Page boundaries, count, remainder, and complete multiset match the approved filtered dataset. Search-only and filter-only multi-page samples exist; a suitable combined fixture must be selected dynamically. |
| CDB-ATT-09-F02 | Reset transitions | P1 | Start on a later filtered page; change Tradeshow, apply search, clear search, clear Tradeshow using the visible control, and restore defaults. | Assert the **approved** current-page reset/retention, selected option, URL and resulting dataset for each transition. MCP observed page 1 after a filter change and search application, but reset policy is unconfirmed. |
| CDB-ATT-09-F03 | Empty and single-page boundaries | P1 | Generate a query absent from the current API dataset; combine with a filter. Derive a query or option with one page when available. | No data rows for no-match; page/control state and any empty message follow approved requirements. Single-page result has no navigable next page. Exact empty-state wording is unconfirmed. |
| CDB-ATT-02-F02 | API/UI consistency | P1 | Capture a fresh contacts baseline under identical search/filter/sort conditions and traverse all result pages. | Compare eight-column record multiplicities and total/page metadata after UI placeholder normalization; require a stable UI ID only if one becomes available. Do not claim direct database verification. |

**Existing UI interaction checks:** ATT-04 currently confirms source-derived input retention and Clear, ATT-07 confirms enabled options and selected URL value, and ATT-09 confirms unfiltered boundaries and the complete unfiltered UI multiset. These checks do not satisfy the functional cases above. Preserve them unchanged until this revision is approved.

**Blocked requirements:** approve exact search fields (especially full name and country), whole/partial and case/space/Unicode matching, Tradeshow label-to-record mapping, AND/OR semantics, pagination reset policy, and empty-state controls/text. Current exploration supports hypotheses but cannot authorize assertions. Country had no usable three-character fixture in the sampled data; ID-level UI reconciliation lacks a verified row identifier. No additional automation or test execution is authorized by this revision.
