# CDB Attendees exploration — 2026-12-23

## Scope and safety

Target: `https://cdb.dev.ckt.ph/contacts`. Explored with Playwright MCP in one authenticated browser session. One approved authentication POST returned HTTP 200; subsequent attendee interactions were read-only. A browser route guard allowed reads, limited authentication to one POST, and blocked other non-read methods. No attendee Save, Update, Delete, import, or send action was used. This is exploration evidence, not an automated test result.

Evidence: [masked screenshot](../screen_shots/2026-12-23-attendees-overview/attendees-masked.png). The attendee table body and account menu were masked. Raw attendee values and credentials are excluded from this report.

## Observed application behavior

| Area | Actual observation | Limit |
| --- | --- | --- |
| Access | Unauthenticated `/contacts` redirected to `/login`. Approved login returned HTTP 200 and navigated to `/dashboard`; authenticated `/contacts` loaded. | Session expiry and unauthorized-role behavior were not explored. |
| Contacts API | Browser GET `/api/contacts` returned HTTP 200. Response keys: `companies`, `contacts`, `source`, `tags`, `total`, `tradeshows`. `contacts` contained 86 records and `total` was 86 at this observation; all 86 IDs were unique. Record keys observed: `city`, `color`, `company`, `country`, `email`, `first_name`, `id`, `last_name`, `name`, `state`, `tags`, `tradeshows`. Browser also requested GET `/api/session` and GET `/api/companies`. | Count is a snapshot, not a fixed requirement. No database access or full field-by-field UI reconciliation was performed. |
| List | Headings `Attendees` and `All attendees`. Columns: First name, Last name, Email, Company, City, State, Tradeshows, Country, Actions. Eight rows displayed on the first page. | Page size was observed, not confirmed from requirements or configuration. |
| Search | Accessible textbox `Search attendees`; placeholder refers to names, email, location, and tradeshow. No `maxlength` attribute. A first-name value selected from actual contacts data produced one visible row in the sampled query. `Clear search` appeared. No new browser API request was observed after filling that query. | Matching fields, normalization, multiplicity, and all-page accuracy were not fully checked. The URL did not gain a `search` parameter in this sample. |
| Tradeshow filter | Accessible combobox `Filter by tradeshow`; four enabled options at this observation, including selected `All tradeshows` with empty value. Selecting one nondefault option set a `tradeshow` URL parameter and kept the option selected. No new API request was observed during that change. | Option labels are intentionally omitted; the URL value was not verified as a backend identifier. Filtering semantics and all-record accuracy remain open. |
| First name sort | `First name` column header has a button and `aria-sort`. Two clicks yielded `none → ascending → none`; no new API request was observed. | Ascending order, restored sequence, tie order, and other sort directions were not verified. |
| Pagination | `Previous page` was disabled on page 1. `Next page` moved from page 1 to 2. Numbered page 11 was available; page 11 displayed six rows, with `Next page` disabled and `Previous page` enabled. This is arithmetically consistent with the observed 86 records and eight-row page size. No new API request was observed during the sampled navigation. | Full traversal, missing/duplicate detection, filtered boundaries, and page reset rules remain open. |
| Add form | Opened without submission, then `Cancel` closed it. First name and Email were required. Inputs: First name text `maxlength=100`, pattern `.*\\S.*`; Last name text `maxlength=100`; Email type email `maxlength=150`; City and State text `maxlength=100`; Country text `maxlength=2`, pattern `[A-Za-z]{2}`. Company had 13 enabled options at this observation. Buttons included Upload Excel or CSV, Cancel, and submit `Add attendee`. | These are browser-declared constraints, not confirmed backend rules. No Save or validation submission was attempted. |
| Errors | No console errors or failed API requests were observed in the inspected session. One CSS preload warning appeared on login. | Other browsers, viewport sizes, and longer interaction sequences were not explored. |

## Unresolved requirements and coverage

- Confirm search fields, normalization, case and Unicode rules, exact/partial behavior, and whether matching uses all pages of the contacts data.
- Confirm tradeshow option meaning, combined search/filter logic, no-match behavior, URL semantics, and reset behavior.
- Confirm First name comparison rules, duplicate/null handling, restoration of source order, and whether descending sort is supported.
- Confirm pagination page-size rule, full-dataset reconciliation, control behavior at all boundaries, and reset behavior under search/filter/sort changes.
- Confirm Add form validation messages and backend validation separately. Save, duplicate, Edit submission, import, and external communication require explicit approved scope and write budgets; no write contract was established here.
- Confirm an authorized QA-owned fixture before opening Edit for data comparison. Email domain alone does not establish ownership.
- Cross-browser and responsive behavior remain not explored in this pass.

No application defect is confirmed from this overview. The observations above must not be promoted to business expectations without plan approval.
