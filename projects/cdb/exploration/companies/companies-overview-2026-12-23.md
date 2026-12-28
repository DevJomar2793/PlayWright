# CDB Companies exploration — 2026-12-23

Status: read-only Playwright MCP exploration. Environment: `https://cdb.dev.ckt.ph/companies`, authenticated Staging session. No company create, update, delete, or upload was submitted. A browser route guard aborted non-read requests. No automation was generated or executed.

## Observed UI and API evidence

| Area | Observation |
| --- | --- |
| Loading | The heading appeared before company cards and Add became ready. A test must wait for data readiness, not only the heading. |
| Summary | At the observation time: 12 companies, 85 linked attendees, 1 attendee without a company. These are changing data, not fixtures. |
| API | Actual authenticated `GET /api/companies` returned HTTP 200 and a JSON object with `attendees`, `companies`, `source`, `total`, and `unassigned`. `companies` was an array of 12; `total` was numeric. Each sampled record had `id`, `name`, `attendees`, `logo_filename`, and `logo_url`. All 12 IDs were nonempty and unique. No response was mocked. |
| Cards | Cards showed a name, linked-attendee count, Edit button, and View attendees link. In-memory comparison of all card `[name, linked count]` pairs against the API records across both pages found zero mismatches. The comparison did not prove the company summary's attendee count or the underlying attendee associations. |
| Pagination | Page 1 displayed 9 cards; page 2 displayed 3. Previous was disabled on page 1; Next was disabled on page 2. Numbered pages were present. The observed page size of 9 is not a confirmed requirement. |
| Search | `Search companies` is a textbox with no declared `maxlength`. One dynamically chosen company name yielded one result for exact, partial, uppercase, leading-space and trailing-space queries. A generated no-match query yielded zero; clearing search restored 9 first-page cards. The URL stayed `/companies` without query parameters in these checks. One fixture does not establish the complete search rule, Unicode behavior, or cross-page accuracy. |
| Add form | `Add company` opened a dialog with one Company input: `required`, `maxlength=150`, pattern `.*\\S.*`. Media Library opened a nested `Choose company logo` dialog. Both dialogs were closed without submission. The browser attributes are frontend constraints; backend validation and business-required fields remain unconfirmed. |
| Edit form | A card's Edit button opened `Edit company`. The Company input was prefilled with that card's name. The same input attributes appeared. `Cancel` closed the form. No field was changed or saved. Persistence after Cancel was not independently re-read. |
| Navigation | `View attendees` linked to `/contacts` with a `company` query parameter. The parameter's semantics and whether it uses name or ID were not established. |
| Network and errors | Browser navigation produced GET `/api/session` and GET `/api/companies` (session HTTP 200). The direct Companies API read returned HTTP 200. No blocked write attempts or request failures were observed in the initial monitored navigation. The page showed no console errors in the inspected form state; warnings appeared but were not classified. Search did not establish whether additional network calls occur. |

## Limitations and unresolved requirements

- Company-name matching, approved query normalization, and search pagination restoration were confirmed later in this report. Other searchable fields and locale behavior remain unresolved; the former invalid-retained-page question is superseded by the approved reset-to-Page-1 search rule.
- Confirm the required company page size, sorting/order, summary count definitions, and whether card counts must reconcile to the attendee API.
- Confirm Add/Edit validation, duplicate-company rules, logo requirements, authorized write environment/account/budget, and cleanup or retention policy before any submission.
- Confirm `View attendees` company-filter semantics and expected navigation behavior.
- Explore empty dataset, long and Unicode search, mobile layout, accessibility, other browsers, API failures, and permission states when suitable access/data is available.
- The initial search probe sampled the page before cards loaded and returned zero cards; that result was a timing artifact. A later probe waited for cards and produced the search observations above. The first attempt to close Add while Media Library was open was intercepted by the top dialog; closing the nested dialog first succeeded. Neither event is classified as a product defect.

Evidence is recorded as endpoint/status/schema, counts, attributes, booleans, and mismatch counts. Raw company names, IDs, logo filenames, and attendee data are excluded from this report.

## Pagination follow-up — read-only MCP

The actual browser `GET /api/companies` returned HTTP 200 with 12 companies during this follow-up. The directory footer exposed `Showing 1–9 of 12 companies` on page 1 and `Showing 10–12 of 12 companies` on page 2. The active numbered button used `aria-current="page"`; the footer range and card count changed together after Next, Previous, and numbered-page clicks. The API record order matched the displayed order for this two-page sample, but ordering is not asserted as an approved business requirement. The UI footer range, active page, and card count provide a non-sensitive readiness signal that does not depend on card names. All actions remained read-only; no company write was transmitted.

## Search follow-up — read-only MCP

An actual Companies API read supplied a company-name fixture in memory. Exact and partial queries each showed one card in the sampled case. A generated no-match term showed zero cards, a `0 companies` footer, and an empty-state message; clearing search restored the first page. These are observed UI facts. The user subsequently approved company-name contains matching, case-insensitivity, and trimming leading/trailing query spaces for CDB-COM-03. Later approvals resolved ordinary internal spaces, exactly two consecutive query spaces, and search pagination restoration; other search fields and locale behavior remain unconfirmed.

## CDB-COM-04 boundary follow-up — read-only MCP

The current actual Companies API dataset contained 12 names with an internal space, three with punctuation, and no non-ASCII names. The search input declared no `maxlength`. A 1,024-character query was retained at full length and caused no document-level horizontal overflow in the sampled desktop view. These are observed facts, not a claim that 1,024 is the maximum. The user then approved literal internal spaces, the same case-insensitive contains rule for punctuation and Unicode, and retention/processing of at least 1,024 characters. A positive Unicode-match fixture remains unavailable; the generated Unicode no-match case checks input handling and dataset reconciliation only.

## 2026-12-28 business-rule approval follow-up

The user approved treating exactly two consecutive internal ASCII spaces in a search query as equivalent to one name gap; ordinary single internal spaces, case-insensitive contains matching, edge-space trimming, punctuation/Unicode matching, and processing through 1,024 characters remain approved. The user also approved a required, non-whitespace Company name with a 150-character maximum and disallowed duplicate names. These are business approvals, separate from the earlier UI/API observations. Logo cardinality, pagination defaults beyond the previously observed two-page sample, and the meaning of summary and `View attendees` counts still need precise confirmation. The user stated a one-request Companies write budget using the `.env` account and random-character synthetic naming, but the specific submission and retention procedure remain under clarification; no write was made during this follow-up. A later read-only MCP navigation redirected to `/login` because the existing session had expired, so no new company or attendee API evidence was collected.

## 2026-12-28 clarification follow-up

The user approved the observed default of nine cards per full page in Companies API order. The earlier instruction to retain the active page on search entry/change was superseded by the later CDB-COM-05 requirement: search entry/change resets to Page 1 and clearing restores the directory page selected before search. The user defined each company attendee count as attendees assigned to that company and `View attendees` as showing exactly those records. The `company` URL value and authoritative attendee-to-company mapping still require read-only verification before assertions. Different companies may reuse the same logo; this does not establish support for multiple logos on one company.

The one-request Companies write scope is now **creation of one uniquely named synthetic QA company** using the account in `.env`. No cleanup policy is available; do not delete or modify existing records, and record any created ID for traceability. This approval does not cover duplicate/invalid submission or Edit Save requests. No write or automation test was executed during this follow-up. The MCP session remained redirected to `/login`, so no fresh protected API evidence was collected.

## CDB-COM-05 search pagination and restoration — read-only MCP

The earlier MCP investigations used actual authenticated `GET /api/companies` data and found that entering or changing search reset Page 2 to Page 1, while clearing restored Page 2. The five-browser automation then failed the **former** retain-Page-2-on-search requirement. Those results remain historical. The newly confirmed requirement approves the reset on entry/change, requires pagination for more than nine matches, and restores the remembered directory page when search clears. See the [CDB-COM-05 investigation](../../results/companies-com05-automation-investigation-2026-12-28.md) for the historical failures and revised classification.

A fresh authenticated MCP check read actual `GET /api/companies` HTTP 200 with 12 records. Dynamically derived queries produced 10 matches (multiple pages), one match (single page), and zero matches. The directory had two pages at the approved nine-card size. For both starting Page 1 and starting Page 2, the observed states were:

| Action | Observed page, range and controls | API-derived card comparison |
| --- | --- | --- |
| Enter the 10-match query | Page 1, 1–9 of 10; two numbered pages, Previous disabled, Next enabled | Ordered displayed Page 1 slice matched |
| Navigate within search | Page 2, 10–10 of 10; Previous enabled, Next disabled | Ordered displayed Page 2 slice matched |
| Change to the one-match query | Page 1, 1–1 of 1; one numbered page, Previous and Next disabled | Ordered displayed slice matched |
| Clear search | Original directory Page 1 or Page 2 restored, with its corresponding 1–9 or 10–12 range | Ordered unfiltered API slice matched |
| Enter a no-match query, then clear | Zero cards, `0 companies`, no pagination buttons; clear restored the original directory page | Empty and restored slices matched |

The MCP check used the approved Staging account, one authentication POST and a guard against company writes. Raw names, IDs, queries, logos, and response bodies were not retained in this report. Page 3+ restoration could not be observed because the current authorized directory had only two pages; automation should cover any further pages if they become available. No automation test was executed for this requirement change.
