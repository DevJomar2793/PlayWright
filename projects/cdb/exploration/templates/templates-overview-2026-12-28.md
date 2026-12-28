# CDB Templates — read-only exploration

Date: 2026-12-28 (Asia/Manila)  
Environment: authenticated CDB Staging, `https://cdb.dev.ckt.ph/templates`  
Method: Playwright MCP browser exploration plus authenticated, actual API GET reads. This was not an automated test execution. A browser route guard blocked non-read requests. No template Save or Delete was submitted.

## Observed UI and API

| Area | Observed evidence |
| --- | --- |
| Directory | Heading `Templates`, `All templates` count, Search templates input, Create New Template button, and one card per returned record. At exploration time there were 11 API records and 11 cards. This count is a snapshot, not a fixed requirement. No pagination control was visible. |
| List API | Actual authenticated `GET /api/templates` returned HTTP 200 and a JSON array. Each inspected record contained nonempty string `id` and `name` and `created_at`/`updated_at`. IDs were unique in this snapshot. The displayed card titles matched the API name multiset and order, with zero observed mismatches. Names are not established as unique identifiers. |
| Detail API | Actual `GET /api/templates/{id}` returned HTTP 200 and an object with `id`, `name`, `design`, `mjml`, `html`, `created_at`, and `updated_at`. The inspected `design` was an object containing `pages`, `assets`, `styles`, `symbols`, and `dataSources`; `mjml` and `html` were strings. Template content was not retained. |
| Search | A dynamically selected existing name returned one card when entered exactly, partially, or uppercase. A generated unmatched query returned zero cards. Clearing search restored all 11. The URL stayed `/templates`; no search-triggered API request was observed. Case-insensitive name containment is an observed hypothesis, not an approved rule. Search input had no declared `maxlength`. |
| Existing editor | Each card had a detail/edit link using its API ID and a Delete button. Opening one link triggered `GET /api/templates/{id}` and loaded `/templates/{id}/edit`. The Template name field matched the detail response and declared `maxlength=100`. Back to templates returned to the list; a fresh detail GET was unchanged. The list briefly displayed zero cards while loading, then all 11 rendered. |
| Preview | Preview opened a dialog with Desktop, Mobile, Light mode, Dark mode, and Close dialog controls. Mobile changed the pressed state from Desktop to Mobile. Opening Preview also triggered `GET /api/contacts`; its purpose and data use remain unconfirmed. No preview content was copied or captured. |
| New-template chooser | Create New Template opened a dialog with one blank option and three preset designs. Selecting the blank option opened `/templates/new` with Template name, Preview, and Save template controls; the name field declared `maxlength=100`. Back returned to the list. A fresh list GET showed the same 11 IDs and count; no template was created. Preset selection was not exercised. |
| Narrow viewport | At 390×844, search, Create, and cards were visible. Document horizontal overflow was false. Other viewport and browser combinations were not explored. |
| Console/network | Reopening and leaving the editor produced a browser console resource error because the read-only guard blocked `POST /api/gjs/telemetry/collect` (`net::ERR_BLOCKED_BY_CLIENT.Inspector`). This is guard-induced evidence, not proof of a product defect. No required template API failure was observed. |

Actual API evidence is distinct from browser responses and from the blocked telemetry request. No responses were mocked. Sanitized metadata is in [the evidence file](../../results/templates/sanitized-mcp-evidence-2026-12-28.json). Raw names, IDs, HTML, MJML, and contact data were kept out of artifacts. No screenshots were saved because the cards, editor, and preview may contain personal or proprietary content.

## Risks and unresolved requirements

- Confirm the intended search fields, normalization, case behavior, empty-result message, and whether the list should search locally or via API. The current observations do not establish those requirements.
- Confirm the allowed Template name length and validation rules. The `maxlength=100` attribute is observed UI behavior only.
- Confirm whether template names can repeat, expected ordering, and any pagination threshold or policy.
- Confirm Preview's use of contacts and whether it can expose attendee data in rendered content.
- Create, Save, update, preset selection that may persist, and Delete require a separately approved Staging write scope, bounded budget, and retention/cleanup policy. Delete was inspected but never clicked; its confirmation behavior is unknown.
- Confirm responsive targets and cross-browser expectations. This exploration used one MCP browser at desktop and one narrow viewport.

No confirmed application defect is filed from this exploration. The guard-induced telemetry error and transient list loading state should be investigated only if they reproduce without the read-only guard or prevent required behavior.
