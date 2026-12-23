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

- Confirm intended company search fields, normalization, case and whitespace rules, pagination interaction, and empty-result behavior before asserting them as requirements.
- Confirm the required company page size, sorting/order, summary count definitions, and whether card counts must reconcile to the attendee API.
- Confirm Add/Edit validation, duplicate-company rules, logo requirements, authorized write environment/account/budget, and cleanup or retention policy before any submission.
- Confirm `View attendees` company-filter semantics and expected navigation behavior.
- Explore empty dataset, long and Unicode search, mobile layout, accessibility, other browsers, API failures, and permission states when suitable access/data is available.
- The initial search probe sampled the page before cards loaded and returned zero cards; that result was a timing artifact. A later probe waited for cards and produced the search observations above. The first attempt to close Add while Media Library was open was intercepted by the top dialog; closing the nested dialog first succeeded. Neither event is classified as a product defect.

Evidence is recorded as endpoint/status/schema, counts, attributes, booleans, and mismatch counts. Raw company names, IDs, logo filenames, and attendee data are excluded from this report.

## Pagination follow-up — read-only MCP

The actual browser `GET /api/companies` returned HTTP 200 with 12 companies during this follow-up. The directory footer exposed `Showing 1–9 of 12 companies` on page 1 and `Showing 10–12 of 12 companies` on page 2. The active numbered button used `aria-current="page"`; the footer range and card count changed together after Next, Previous, and numbered-page clicks. The API record order matched the displayed order for this two-page sample, but ordering is not asserted as an approved business requirement. The UI footer range, active page, and card count provide a non-sensitive readiness signal that does not depend on card names. All actions remained read-only; no company write was transmitted.

## Search follow-up — read-only MCP

An actual Companies API read supplied a company-name fixture in memory. Exact and partial queries each showed one card in the sampled case. A generated no-match term showed zero cards, a `0 companies` footer, and an empty-state message; clearing search restored the first page. These are observed UI facts. The user subsequently approved company-name contains matching, case-insensitivity, and trimming leading/trailing query spaces for CDB-COM-03. Other search fields, internal whitespace, Unicode/locale behavior, and pagination reset on filter changes remain unconfirmed.

## CDB-COM-04 boundary follow-up — read-only MCP

The current actual Companies API dataset contained 12 names with an internal space, three with punctuation, and no non-ASCII names. The search input declared no `maxlength`. A 1,024-character query was retained at full length and caused no document-level horizontal overflow in the sampled desktop view. These are observed facts, not a claim that 1,024 is the maximum. The user then approved literal internal spaces, the same case-insensitive contains rule for punctuation and Unicode, and retention/processing of at least 1,024 characters. A positive Unicode-match fixture remains unavailable; the generated Unicode no-match case checks input handling and dataset reconciliation only.
