# CDB Users test plan — 2026-12-28

Status: **proposed, awaiting requirement and plan approval**. Based on [read-only MCP exploration](../../exploration/users/users-overview-2026-12-28.md). No Users automation has been generated or executed. Use only the approved CDB Staging account and URL. Keep account emails, passwords, tokens, and IDs out of logs, call logs, screenshots, traces, attachments, and reports. Register listeners before actions and guard every browser non-read request. Derive fixtures dynamically from the actual authenticated API; do not rely on email alone when identity can be duplicated.

| ID | Priority | Scenario, data, and steps | Proposed expected result and API checks | Risk / state |
| --- | --- | --- | --- | --- |
| CDB-USR-01 | P1 | Open `/users`; capture actual `GET /api/users`. | HTTP 200, confirmed JSON keys/types, `total` equals array length, unique nonempty IDs, ready table. Compare summary values only after definitions are approved. | Read-only; API shape observed. |
| CDB-USR-02 | P1 | Reconcile all displayed Email, Role, and Created values with the API; preserve multiplicities. | No missing/extra records. Format Created using the approved timezone/locale; report ID-level mapping separately where UI IDs are absent. | Read-only; timezone and ID mapping pending. |
| CDB-USR-03 | P1 | Search with dynamically chosen exact, partial, case-varied, padded, and no-match email terms; clear search. | Data rows match the approved email matching rule; no-match shows the approved empty row; clear restores the source dataset. Do not count the placeholder as a user. | Read-only; matching/normalization pending. |
| CDB-USR-04 | P1 | Select each enabled role option; compare all result pages with API roles. | Results match the approved role semantics; selection and any URL/API behavior are consistent. | Read-only; role semantics pending. |
| CDB-USR-05 | P1 | Combine a dynamic email search with its own and a different role; Clear filters. | Combined filtering and reset follow approved AND/OR and clearing rules; preserve all source records. | Read-only; combination/reset rules pending. |
| CDB-USR-06 | P1 | Navigate Previous, Next, and numbered pages with enough authorized users; combine search/filter. | Page count from approved page size and actual total; boundary controls, all-page records, and reset behavior correct. | **Blocked:** current dataset has one page; page-size/reset rules unconfirmed. |
| CDB-USR-07 | P1 | Open Add user, inspect attributes and enabled role choices, Cancel. Optionally test native invalid input without Save after approval. | Form opens/closes without a write; declared fields match confirmed UI requirements. Do not enter a real or previously recorded password. | Read-only portion available; validation rules pending. |
| CDB-USR-08 | P1 | Open Edit for a reliably mapped authorized fixture; compare prefill and read-only Email; Cancel; fresh API read. | Correct user opens and all existing records remain unchanged. Skip with a clear blocker if only ambiguous email mapping is available. | Read-only; stable mapping prerequisite. |
| CDB-USR-09 | P1 | Open Change password, inspect required fields and Show passwords checkbox, Cancel. | Dialog opens/closes without updating credentials or ending sessions. Never click Update password in a read-only test. | Read-only portion available; side-effect requirement pending. |
| CDB-USR-10 | P2 | Test permission states, self-edit, last-admin safeguards, backend/API failures, mobile/tablet/desktop and five configured browsers. | Behavior matches approved access, error, and responsive requirements; no credential or account data leaks. | Blocked/partial by account roles, fixtures, and requirements. |
| CDB-USR-11 | P1 | Create user, change role, change password, and negative/duplicate submissions. | Validate actual request method/path/payload, HTTP/business response, UI feedback, fresh-read persistence/rejection, and unchanged unrelated users. Account-email and session side effects are explicitly bounded. | **Blocked:** no Users write authorization, synthetic domain, request budget, API contract, or retention/cleanup policy. |

## Requirements to confirm

1. What email search and role-filter rules are approved, including case, whitespace, combined behavior, and Clear filters?
2. What Created date timezone/locale, summary definitions, default order, page size, and pagination-reset behavior are required?
3. Is email unique, and what stable ID mapping may tests use when row attributes contain no ID?
4. Are the observed Add/Change password HTML constraints approved business rules? What are role permissions, password policy, duplicate-email rule, self-edit and last-admin protections?
5. Does Add user invite or notify anyone? What is the approved synthetic domain, account retention/cleanup method, and bounded write budget for create, role change, and password change? Is sign-out of other sessions acceptable in a dedicated test account?

After approval, implement the confirmed read-only cases first, review privacy and safety controls, validate TypeScript and discovery, then execute authorized scenarios. Keep permanent writes and unavailable fixtures explicitly blocked. No current observation alone is an approved business expectation.
