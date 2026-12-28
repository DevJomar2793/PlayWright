# CDB Media Library — read-only exploration

Date: 2026-12-28 (Asia/Manila)  
Target: `https://cdb.dev.ckt.ph/media-library`, authenticated CDB Staging session  
Method: Playwright MCP browser exploration and actual authenticated API GET reads. A browser route guard blocked non-read requests. This was not a Playwright Test execution; no image was uploaded or removed.

## Observed UI and actual API evidence

| Area | Sanitized observation |
| --- | --- |
| Loading | Route `/media-library` had a Media Library heading. On reload, actual browser `GET /api/session` and `GET /api/media` returned HTTP 200. No console errors or failed requests were captured during that reload. |
| List API | Direct authenticated `GET /api/media` returned HTTP 200, `application/json`, and an array of 12 records at the time of exploration. An inspected record had string `id`, `name`, `filename`, `url`, `mime_type`, and `created_at`; numeric `size`, `width`, and `height`. All 12 IDs and URLs were unique in this snapshot. Counts are dynamic, not fixed requirements. |
| Gallery accuracy | UI displayed `12 images`, 12 View actions, 12 Remove actions, and 12 images. Visible names and image URL multisets matched the API records with zero mismatches. All displayed images had alt text and no broken loaded image was observed. Several records shared the same name; one name appeared 10 times. Name or filename alone cannot identify a record reliably. No media IDs were found in the inspected card data attributes. |
| Search | Search images input had no declared `maxlength`. A dynamically selected existing name, partial query, and uppercase query each showed one result; a repeated-name query showed all 10 matching records. A generated unmatched query showed zero results and `No matching images`. Clearing restored all 12. Leading, trailing, and surrounding spaces produced the same single result in the sampled query. The URL remained `/media-library`; no search-triggered API request was observed. Case-insensitive, trimmed name containment is an observed hypothesis, not an approved business rule. |
| View | Clicking one View action opened a dialog on the same route, with one image and Close dialog button; it displayed dimensions and size. No API request was observed for opening the dialog. Close returned to the gallery; a fresh list GET still contained 12 records. Image content and filenames were not retained. |
| Upload controls | The page had an Upload Images button, a drop area, and one `input[type=file]` with `multiple=true` and `accept=image/png,image/jpeg,image/gif,image/webp`. UI text declared PNG, JPEG, GIF, or WebP and up to 2 MB per image. No file was selected, so validation, actual size limits, upload API, persistence, and duplicate-file behavior are unverified. |
| Remove | Every item had a Remove button. It was not clicked because it may immediately delete an existing asset. Confirmation behavior and API contract are unknown. |
| Pagination/filtering | No pagination control or filter dropdown was visible with 12 records. No behavior for larger datasets was established. |
| Narrow viewport | At 390×844, Upload Images and Search images were visible; all 12 View and Remove actions remained present; document horizontal overflow was false. Other browsers and viewport sizes were not explored. |

The media URL comparison used URL strings only in memory; neither URLs nor media names, image content, thumbnails, or raw API bodies were saved. The [sanitized evidence](../../results/media-library/sanitized-mcp-evidence-2026-12-28.json) records counts, schema, and mismatch totals. No screenshots were captured because existing media may be proprietary or sensitive. Actual API GET evidence is separate from any mocked response; no responses were mocked.

## Unresolved requirements and risks

- Confirm searchable fields, case and whitespace normalization, empty-state wording, and whether client-side search is required behavior.
- Confirm accepted MIME types, image signatures, dimensions, per-image and batch limits, duplicate-file handling, and exact validation feedback. The displayed 2 MB limit and file `accept` list are observations only.
- Confirm upload endpoint, method, request/response schema, partial-batch behavior, persistence, authorization, retention, and cleanup before any real upload.
- Confirm whether View must preserve exact dimensions, size rounding, and accessibility behavior; the sampled dialog was observed only once.
- Confirm Remove confirmation behavior, ownership rules, references from templates, delete contract, and recovery/retention policy before clicking it.
- Confirm expected ordering, pagination threshold, role permissions, and the cross-browser/responsive matrix.

No confirmed application defect was established. No application source, automation script, or existing media record was changed.
