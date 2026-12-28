# CDB Companies implementation review — 2026-12-23

Scope: read-only Companies automation. No feature test was executed and no company write was sent during implementation.

| Plan ID | Status | Review |
| --- | --- | --- |
| CDB-COM-01 | Implemented, not run | Actual authenticated API GET and browser GET status, response keys, total, unique IDs, and ready controls. |
| CDB-COM-02 | Implemented in part, not run | Dynamic observed page size, expected page count, Previous/Next/numbered controls, and all-card multiset against actual API. Fixed page-size and order requirements remain unconfirmed. |
| CDB-COM-03–05 | Blocked | Search fields, matching/normalization, and reset rules need business confirmation. |
| CDB-COM-06 | Implemented in part, not run | Add and nested Media Library open/close without submission. Field attributes recorded as observations, not asserted business rules. |
| CDB-COM-07 | Implemented in part, not run | Select a card uniquely mapped to an API company by displayed name; compare prefill; Cancel; fresh GET ensures unchanged company multiset. If no unique mapping exists, skip with a clear blocker. |
| CDB-COM-08–09 | Blocked | Attendee-link semantics, counts, empty/error fixtures, responsive and access requirements need confirmation or data. |
| CDB-COM-10 | Blocked | No company write authorization, budget, contract, or retention policy. |

Safety: browser non-read requests are aborted and counted; login uses the existing one-POST Staging setup. Company records remain in memory. Assertions report counts or booleans, and trace/screenshot/video capture is disabled because company names and logos may identify customers. The script is configured for Chromium, Chrome, Edge, Firefox, and WebKit with one worker and zero retries.

Validation: TypeScript compilation completed with no errors. Playwright discovery found 4 tests in each of five browsers (20 total). No test outcome is claimed from discovery. The feature command is `npm run test:cdb-companies`.

## Script review findings

Review status: pagination and privacy changes implemented; **revised script pending review and approval before execution**. No browser test was run.

1. **Resolved in code — pagination readiness:** the test now waits for the footer range, active page, API total, and full card count before deriving page size. It independently compares `ceil(API total / observed page size)` with the numbered page count.
2. **Resolved in code — page transition:** Next, Previous, and numbered navigation wait for the requested page indicator, range, total, and card count. No first-card-change assumption remains; visually identical cards are compared as multisets.
3. **Resolved in code — privacy on locator failure:** card reads and clicks that may expose company/asset names rethrow a fixed action label with the error class only. Assertions use booleans or mismatch counts. Screenshot, trace, and video capture remain off. Genuine failures still fail the test. Runtime reporter output is not yet verified because execution awaits approval.
4. **Resolved in code — navigation data:** Previous and numbered navigation compare the complete displayed card multiset against the previously captured page after a condition-based page wait.
5. **Coverage limits:** CDB-COM-03–05, CDB-COM-08–10 remain blocked as documented. CDB-COM-06 records field attributes without asserting them as business requirements, which is appropriate. CDB-COM-07 skips with a clear reason if no uniquely named card is available; it does not establish a general card-to-ID mapping.

The route guard, actual API status/schema checks, unique API ID check, multiset comparison without raw values in assertions, one-worker/zero-retry configuration, and five-browser discovery align with the approved read-only scope. The authentication setup permits one approved login POST and blocks all other writes; the Companies tests add their own non-read browser guard.

Read-only MCP follow-up verified the footer and active-page signals on both pages and after Next, Previous, and numbered navigation. TypeScript validation and test discovery were repeated after the revision; 4 tests remain discoverable in each of the five browsers (20 total). No browser test has passed or failed yet.

## Execution addendum

The first targeted execution exposed a shared-run-ID configuration defect before any test step: setup and workers independently evaluated `randomUUID()`, so workers could not find the authentication state file. The Companies npm command now generates a fresh run ID once and passes it to the Playwright process and its workers. After this fix, TypeScript and discovery passed, targeted Chromium passed 4/4, and the full five-browser suite passed 20/20 with zero retries. See the [execution report](companies-read-only-five-browser-2026-12-23.md). The earlier static-review statement above records the state at that time and is superseded by this execution addendum.

## CDB-COM-03 implementation addendum

The user approved the company-name contains rule with case-insensitive comparison and leading/trailing query-space trimming. Four CDB-COM-03 cases now derive exact, partial, padded, and no-match queries from the actual API dataset or a generated collision-resistant term. They compare card name/count multiplicities across all result pages, verify the empty state and clear behavior, and register Companies API request/response listeners before search actions. No new API response is required for client-side search. Query values and company names remain in memory; assertions and annotations contain only booleans and counts. A read-only route guard remains active. TypeScript passed and discovery found 8 tests per browser (40 total). The new cases have **not run**; the prior 20/20 execution covers only CDB-COM-01, -02, -06, and -07. CDB-COM-04–05 and -08–10 remain blocked/pending.

## CDB-COM-04 implementation addendum

The user approved literal internal spaces, case-insensitive contains matching for punctuation and Unicode, and retention/processing through 1,024 characters. Eleven CDB-COM-04 cases were added without changing the earlier tests. They use actual API names for case, space, and punctuation inputs; generated Unicode and 256/512/1,024-character queries cover unavailable or long inputs. Every case compares all result pages and multiplicities to the actual Companies API and checks retained length, layout overflow, console errors, and required API failures. Listeners are registered before search actions and removed afterward. Raw company names and query text are not included in assertion messages or annotations. Positive Unicode matching remains blocked by the current fixture set. TypeScript passed and discovery found 19 tests per browser (95 total). These new cases have **not run**; the earlier 20/20 report remains historical evidence only.

## CDB-COM-04 failure addendum

The new suite was subsequently run. The repeated-internal-space case failed in all five browsers; read-only MCP and targeted Chromium confirmed literal API matches=0 and displayed cards=1. The approved expectation is retained. A sanitized count diagnostic was added, and the Companies runner disables Playwright's automatic page snapshot on failure to avoid exposing company names in the error context. See [CDB-COM-04-D01 investigation](companies-com04-repeated-space-investigation-2026-12-23.md). The earlier statement that CDB-COM-04 had not run describes its implementation state at that time.

2026-12-28 revision pending approval: the developer confirmed that a query with exactly two consecutive internal ASCII spaces is accepted as the equivalent one-space gap. The CDB-COM-04 matcher and page-settling check now use that narrow normalization, and the affected test name reflects the revised scenario. Existing literal single-space, case-insensitive, edge-trimming, punctuation, Unicode, and length checks remain. Historical failures above are unchanged; D01 awaits closure after business approval. No revised automation execution has occurred.

Offline validation of this revision: TypeScript passed with `npx tsc --noEmit --target es2022 --module nodenext --moduleResolution nodenext --esModuleInterop --skipLibCheck --types node tests/cdb/companies/companies.spec.ts`. `npm run test:cdb-companies -- --list` discovered 95 tests total (19 in each of Chromium, Chrome, Edge, Firefox, and WebKit), including the renamed case. The initial TypeScript invocation used removed `node10` resolution and stopped before source checking; it was rerun with NodeNext. `git diff --check` passed. No browser test or company write was executed.
