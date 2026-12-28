# CDB Tradeshows exploration — 2026-12-28

Status: read-only Playwright MCP exploration of `https://cdb.dev.ckt.ph/tradeshows` with the approved Staging account. The expired session was restored through one authorized `POST /api/session/login` (HTTP 200). A browser route guard blocked all other non-read methods. The retained browser network list contained 15 API GETs, that one authentication POST, and no feature POST, PUT, PATCH, or DELETE. No automation script or test was generated or executed. No tradeshow, edition, or attendee record was changed.

## Actual API evidence

| Read | Observed response |
| --- | --- |
| Browser directory | `GET /api/tradeshows?q=` returned HTTP 200. A direct authenticated `GET /api/tradeshows` also returned HTTP 200. JSON object keys: `tradeshows`, `total`, `attendees`, `unassigned`, `source`. |
| Directory records | At observation time, `total=5`, and the `tradeshows` array contained five records with unique, nonempty string `id` values. Record keys: `id`, `name`, numeric `attendees`, and `editions`. Four edition stubs were present across the five records; each stub had string `id` and numeric `year`. |
| Edition details | Actual `GET /api/tradeshows/{tradeshowId}/editions` returned HTTP 200 and a JSON array. Sample record keys: `id`, `tradeshow_id`, `year`, `start_date`, `end_date`, `location`, `notes`, `attendees`. All five dynamically selected tradeshow reads returned 200; their edition-attendee totals matched their respective directory card counts. |
| Edition attendees | Actual `GET /api/tradeshows/{tradeshowId}/editions/{editionId}/attendees` returned HTTP 200 and a JSON array. Sample keys: `attendee_id`, `first_name`, `last_name`, `email`, `company`, `attended_at`, `linked_at`. For the sampled populated edition, 56 nonempty `attendee_id` values were unique. Raw attendee fields are excluded from this report. |
| Summary reconciliation | Directory `attendees=56`, `unassigned=30`; fresh `GET /api/contacts` returned 86 records. Across all four edition-attendee reads, 67 attendance links contained 56 distinct attendee IDs. Thus 86 − 56 = 30 and the directory's linked count equaled the distinct ID count, while the sum of card attendance counts was 67. These relationships are observed data; the intended business definitions still need confirmation. |

All API evidence above is **actual**, not mocked. Record names, IDs, attendee details, URL parameter values, and response bodies are retained only in the MCP session and are not copied into project artifacts. The [sanitized evidence](../../results/tradeshows/sanitized-mcp-evidence-2026-12-28.json) records schemas and counts.

## Observed UI behavior

| Area | Observation and limit |
| --- | --- |
| Directory | Cards displayed one H3 name, attendee count, Edit control, edition control, and attendee navigation where applicable. The complete five-card multiset of `[name, attendee count, edition years]` matched the actual directory API with zero missing or unexpected cards. The footer said `Showing 1–5 of 5 tradeshows`; Previous and Next were disabled. Multi-page behavior is untested because the current data fits one page. |
| Search | The `Search tradeshows` input had no declared `maxlength`. One dynamically selected name yielded 1 exact, 2 partial, and 1 uppercase result; a generated no-match term yielded 0; clearing restored 5. The URL stayed `/tradeshows`. No new API request was observed during those search actions. Case-insensitive name-contains matching is a **hypothesis**, not an approved requirement. |
| Sort | The default selected value was `name-asc`. Enabled choices were `name-asc`, `name-desc`, `attendees-desc`, and `attendees-asc` (labels: Name A–Z, Name Z–A, Most attendees, Fewest attendees). The two name orders matched a sampled `localeCompare` ordering and both attendee-count orders were numerically monotonic. No new API request was observed during sorting. Case/locale rules and tie order remain unconfirmed. |
| New/Edit tradeshow | New and Edit opened dialogs with one input named `tradeshow`, declared `required`, `maxlength=120`, and pattern `.*\\S.*`. Edit prefilled the selected card's name. Cancel closed the dialogs without submission. These are frontend attributes, not confirmed backend/business constraints. |
| Editions | View editions opened a dialog. A record with no editions showed `No editions yet` and Add edition. A populated record exposed Edit edition and View attendees controls by year. Actual edition-detail GETs were observed in the retained network list. |
| Add/Edit edition | Add edition showed required numeric Year with `min=1000`, `max=9999`; optional Location (`maxlength=150`), Start date, End date, and Notes (`maxlength=500`). Edit edition prefilled the selected year and fields; one sampled End date had a minimum equal to the existing Start date. Cancel returned to the Editions dialog. No Save was clicked. Date dependency and year-uniqueness business rules are unconfirmed. |
| Edition attendees | View attendees for an edition opened an attendee dialog rather than navigating to `/contacts`. One sampled edition had no linked attendees; another showed attendee controls. The dialog exposed Back to editions, Import Excel, Link attendees, and Undo attendance actions. Link attendees opened a selection view with search, select-all, selected count, Cancel, and submit control. Import Excel exposed a file input accepting `.xlsx,.csv`. No select, file upload, import, link, or undo action was submitted. |
| Card attendee links | Where present, View attendees links pointed to `/contacts` with a `tradeshow` query parameter. The parameter's canonical value and exact filter semantics were not established. |
| Responsive and errors | At a sampled 390×844 viewport, search, sort, New, and all five cards remained visible with no document-level horizontal overflow. This is a single viewport/engine observation, not cross-browser or real-device certification. No console errors or network failures were observed in the captured navigation; warnings appeared but were not classified. |

## Risks, blockers, and unresolved requirements

- Confirm search fields, case/whitespace/Unicode matching, empty state, and whether search and sort are specified to remain client-side.
- Confirm name sort collation and tie order, attendee sort tie order, default sort, and whether sorting applies across all pages.
- Confirm page size and pagination reset rules; the current five records do not cover multiple pages.
- Confirm summary count definitions, including distinct attendees versus attendance links, and how unassigned is calculated.
- Confirm tradeshow/edition uniqueness, allowed years and dates, required fields, validation feedback, API error contracts, and whether edits can affect linked attendees.
- Confirm attendee-link routing/query semantics, edition attendance rules, import behavior, Undo attendance behavior, and external side effects.
- Create/edit/edition/link/unlink/import cases are **blocked** without explicit bounded Staging write authorization, approved synthetic data, retention/cleanup rules, and API contracts. Negative submissions also count as potential writes.
- No empty directory, permission-denied, backend-error, tablet, other-browser, or multi-page fixture was available in this exploration. No screenshot was retained because the page and attendee dialogs display potentially sensitive names; evidence is sanitized counts, schemas, and control metadata.

Two attempted read-only probes timed out because their locators or wait hypotheses were wrong; they did not submit requests. They are not classified as product defects. The exploration supports the proposed plan below; it does not establish approved business behavior.
