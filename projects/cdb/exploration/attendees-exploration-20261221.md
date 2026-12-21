# CDB Attendees exploration — 2026-12-21

Latest ATT-04 evidence: [authenticated Playwright MCP positive-search validation](attendees-search-exploration-20261221.md#cdb-att-04--playwright-mcp-positive-search-validation) records 54 dynamically selected query comparisons and full table-value/multiplicity reconciliation against the actual contacts response. Updated expectations remain unapproved.

Search follow-up: see [dedicated search exploration](attendees-search-exploration-20261221.md) for stabilized field, normalization, filter/reset and pagination observations. Historical unresolved search notes below are superseded where the follow-up provides evidence; product requirements still need confirmation.

## Approved follow-up inspection and execution

After plan approval, MCP reconfirmed the unauthenticated `/contacts` → `/login` redirect. Local Chromium was used for authenticated inspection because MCP could not access local credentials. The local inspection allowed one authentication POST and blocked all other non-read methods. Actual GET `/api/contacts` returned HTTP 200, the previously observed keys, 69 contacts and total 69. These counts are fixture observations, not fixed assertions or pagination reconciliation.

Clear filters was activated after a synthetic no-match search and reset the search input. The add form has associated labels, a Cancel button and an Add attendee submit button. Cancel dismisses it without persistence. Country's two-character DOM limit does not establish a backend country-code rule. No Save, import, edit, delete or email action was executed. No blocked non-read request was observed during inspection or the subsequent suite.

The approved seven-check subset passed in Chromium. See [execution report and unresolved-case register](../results/2026-12-21T01-57-52-740Z-cdb-attendees/summary.md). The historical notes below describe the initial exploration; this follow-up supersedes the corresponding unverified Clear filters/form-control observations.

Reference: prompts/explore-and-test-planning.md adapted to Attendees at https://cdb.dev.ckt.ph/contacts. No Codegen reference. Read-only scope: inspect list/search/form only; no Save, import, edit submission, delete or email action. No automation scripts or runner tests created.

## Method and access

Playwright MCP confirmed unauthenticated /contacts redirects to /login. MCP cannot read local .env in this session; authenticated exploration used local Playwright Chromium with CDB credentials read from .env. Two short-lived sessions were used (initial layout inventory, then loaded list/form inspection). Contexts closed afterward. No auth state, credentials, raw contact bodies or profile values retained.

## List, search and controls

Page title SCA Contact Database; headings Attendees and All attendees. Search accessible name Search attendees; placeholder “Search names, email, location, tradeshow…”. Filter by tradeshow has All tradeshows plus three fixture options. First name is a sort button. Other headers: Last name, Email, Company, City, State, Tradeshows, Country, Actions. Previous page, Page 1 and Next page controls present. Eight rows rendered after loading; this is a fixture sample, not a fixed page-size requirement. Edit buttons include attendee names in accessible text. No row action was activated.

A unique synthetic search `qa-no-match-20261221` produced exact feedback:

> No attendees found
>
> Try another name, email, company, location, or tradeshow.
>
> Clear filters

Search was cleared before opening Add attendee. Matching fields, case/whitespace normalization, combined tradeshow filtering, clear-button activation, sort direction and pagination behavior remain unverified. The first inventory caught one loading row; it is not evidence of an empty dataset.

## Add attendee inspection

Add attendee was opened without submitting. The form was not exposed as role=dialog in the inspected DOM; its exact container semantics, heading, save/cancel controls and dismissal require further exploration. Observed HTML field constraints:

| Field/name | Type | Required attribute | maxlength |
| --- | --- | --- | --- |
| first_name | text | Yes | 100 |
| last_name | text | No | 100 |
| email | email | Yes | 150 |
| company | select | No | Not applicable |
| city | text | No | 100 |
| state | text | No | 100 |
| country | text | No | 2 |

These are DOM constraints, not confirmed backend requirements. Form label associations, tradeshow/tag entry controls, actual validation messages, duplicate rules, whitespace, numeric/Unicode handling, success feedback and persistence were not exercised. No Save request or endpoint was observed. Do not assume country maxlength 2 proves an ISO-code rule.

## Actual read APIs

GET /api/session: 200, keys active/profile (values omitted). GET /api/contacts: 200, keys contacts/total/companies/tags/tradeshows/source; contacts array had 69 entries in this fixture. Item keys: id, first_name, last_name, email, company, city, state, country, name, tradeshows, tags, color. GET /api/companies: 200, keys companies/total/attendees/unassigned/source; companies array had 12 entries. These are actual reads, not mocks. Eight displayed rows versus 69 contacts requires pagination/filter reconciliation before an assertion; not a confirmed mismatch. Status/schema keys were captured, but record-by-record API/UI comparison was not performed.

## Resources, responsive and evidence

Two HTML images loaded with empty alt and object-fit contain. No video/audio/iframe present. Desktop 1440×900 document width 1440; mobile 390×844 document width 390. No measured document overflow. Table usability, image aspect ratio, keyboard reachability, focus, mobile navigation and accessible names beyond listed controls need verification.

- [Initial inventory](../results/attendees-exploration-20261221/inventory.json)
- [Loaded controls and sanitized API schema](../results/attendees-exploration-20261221/controls.json)
- [Desktop layout screenshot](../screen_shots/attendees-20261221/desktop-sanitized.png)
- [Mobile layout screenshot](../screen_shots/attendees-20261221/mobile-sanitized.png)

Screenshots hide all text, input/select contents, rows and images to protect contact data. They are layout evidence only, captured during initial loading, not proof of final content or image appearance. No confirmed application defect. Console/network failure coverage, response business semantics, roles, write validation and database state remain unverified. Existing attendee records were not modified; zero records created, so cleanup not required.
