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

2026-12-28 approval follow-up: the user approved the two-space business rule, required non-whitespace Company name, 150-character maximum, and no duplicate company names. D01 is closed as a requirement mismatch; its historical failures remain. The user identified the `.env` account and a one-request Companies write budget, with random-character synthetic naming. The exact single write action and retention procedure are being clarified; no write has been performed. Pagination defaults, summary count meaning, View attendees semantics, and logo cardinality are also being clarified before new assertions are added.

2026-12-28 clarification: the user approved nine cards per full page in Companies API order, retention of the current page when search changes or clears, assigned-attendee count semantics, exact company membership in View attendees, logo reuse across different companies, and **one synthetic company creation** under the one-request budget. The existing script covers dynamic pagination and safe Add/Edit inspection but does not yet assert the new page-size/order/count rules, test search-page retention, reconcile attendee membership, or perform creation. Its route guard still blocks company writes. No tests or company write were run after this clarification. The MCP session redirected to `/login` during a read-only follow-up, so fresh reference mapping remains unavailable. Existing execution results are unchanged.

## 2026-12-28 static review against the approved plan

Scope reviewed: `tests/cdb/companies/companies.spec.ts`, its Playwright config and shared read-only authentication setup. This is a static review and discovery check, not execution evidence.

| Plan ID | Review result |
| --- | --- |
| CDB-COM-01 | **Partial.** Actual Companies GET status, structure, total, and unique IDs are asserted. The approved per-company attendee-count meaning is not reconciled to a complete contacts reference. Page-wide linked/unassigned total definitions are not yet approved; the plan wording was corrected during review. |
| CDB-COM-02 | **Partial.** Previous, Next, numbered pages, ranges, boundaries, and full card multiset are covered. The approved default size of nine and exact Companies API order are not asserted; deriving the current size and comparing only a multiset could pass a wrong size or reordered cards. |
| CDB-COM-03 | **Implemented.** Exact, partial, padded, and no-match/clear cases use dynamic API data and sanitized multiset comparisons. The script returns to page 1 before a clear, which is appropriate to this independent baseline case but does not cover CDB-COM-05. |
| CDB-COM-04 | **Implemented for available fixtures.** Case, edge spaces, one internal space, approved two-space equivalence, punctuation, Unicode no-match/input handling, and 256/512/1,024-character inputs are present. Positive Unicode matching remains blocked by the missing fixture. Three-or-more spaces and stored doubled spaces remain outside the approved oracle. |
| CDB-COM-05 | **Missing.** No test starts on a later page and verifies that a search change and clear preserve the current page. Behavior when the page becomes invalid remains blocked pending an expected fallback. |
| CDB-COM-06 | **Partial.** Add and nested Media Library open/close safely; the required flag, pattern presence, and maximum length are only annotated. Approved required/non-whitespace/150-character rules are not asserted. |
| CDB-COM-07 | **Implemented for the read-only portion.** A uniquely named API-mapped company is opened and canceled, and the full API record multiset is unchanged. The unique-name fallback is explicit. |
| CDB-COM-08 | **Missing.** Neither the link's company mapping nor all attendee results are compared with an authorized contacts dataset. The prior MCP session expired, so fresh mapping evidence is still unavailable. |
| CDB-COM-09 | **Blocked/absent.** Empty/error/unauthorized fixtures and responsive coverage are not implemented. Five desktop browser projects are configured. |
| CDB-COM-10 | **Missing and safely excluded.** No one-company creation scenario exists. The current non-read route guard blocks all company writes, and `grepInvert: /@write/` excludes tagged writes. A future implementation must isolate one authorized creation, share a one-request budget across browsers, use zero retries, stop on uncertain outcomes, and retain the created QA record. Duplicate/invalid and Edit Save submissions remain outside the approved budget. |

Safety review: the current suite has one worker, zero retries, an approved-origin check, a shared one-POST login gate, and a browser non-read route guard. Explicit assertions report counts or booleans rather than raw company or logo values; traces, screenshots, and video are disabled for this sensitive suite. The guard does not govern a future direct `APIRequestContext` write, so the creation case needs its own exact endpoint/method budget guard before it can be added. No app source was changed.

Validation: TypeScript compilation passed for the spec, config, and shared setup using NodeNext resolution. `npm run test:cdb-companies -- --list` discovered 95 tests, 19 in each of Chromium, Chrome, Edge, Firefox, and WebKit. Discovery did not invoke the login setup or execute tests. No browser test, authentication POST, or company write was performed for this review. The revised plan and script require implementation review before execution; the existing historical run results remain unchanged.

## 2026-12-28 CDB-COM-05 implementation addendum

Read-only MCP used actual `GET /api/companies` data and found two different queries with enough results for Page 2. Entering and changing search moved a still-valid Page 2 to Page 1, while clearing from Page 2 retained it. The displayed cards matched the API slice for the actual active page. This is [potential defect CDB-COM-05-D01](companies-com05-mcp-investigation-2026-12-28.md), not an approved change to the expectation.

The new CDB-COM-05 test derives two discriminating queries and expected ordered slices from the actual API, verifies the approved nine-card size, and starts each Enter, Change, and Clear action on Page 2. It waits for the filtered total, range, and actual card multiset to settle for whichever page the UI selects, then uses sanitized soft assertions to check that Page 2 stayed active and its ordered API slice has no missing or unexpected records. Restoring Page 2 between actions lets all three stages run even if an earlier retention assertion fails. API/console/network listeners precede the search actions; the existing route guard still blocks writes. Raw company values remain in memory.

TypeScript compilation passed for the spec, config, and shared setup. Test discovery found 100 tests total, 20 in each of Chromium, Chrome, Edge, Firefox, and WebKit. No automation test or company write was executed. The invalid-page-after-filter scenario remains blocked by its missing expected behavior. Historical results above are unchanged.

## 2026-12-28 CDB-COM-05 failed-test follow-up

The recorded five-browser execution and focused Chromium run failed the approved Page 2 retention check. A separate automation diagnostic compared actual Page 1 cards to the expected Page 2 slice after the UI reset, creating misleading missing/extra-record failures. The comparison now uses the API-derived slice for whichever page is actually displayed, while Page 2 and its range remain independent assertions. The focused rerun still failed only the page-selection/range behavior; card data accuracy was no longer mislabeled. See the [sanitized automation investigation](companies-com05-automation-investigation-2026-12-28.md). TypeScript and discovery passed after this correction. No company write occurred, and the invalid-page scenario remains blocked.

## 2026-12-28 CDB-COM-05 revised requirement review

The newly approved rule resets search results to Page 1 on keyword entry/change and restores the remembered directory page on clear. CDB-COM-05-D01 is closed as superseded; earlier failures remain historical. Read-only MCP verified multi-page (10 matches), single-page (one match), and no-match flows from directory Pages 1 and 2, with matching API-derived card slices and controls. The revised CDB-COM-05 test dynamically selects these fixtures, checks every available starting page and every multi-page search result, compares ordered cards and multiplicities, and retains sanitized read-only monitoring. Page 3+ restoration is fixture-blocked with the current two-page directory. The revised automation has not been executed.

## Subsequent implementation status

CDB-COM-02 now asserts the approved nine-card full page and exact API order, preserving the existing multiset and boundary checks. CDB-COM-06 now asserts required, 150-character, and whitespace-only native validity while the read-only route guard is active; it clears the synthetic value before Cancel. CDB-COM-08 is explicitly skipped because the URL parameter and contacts-to-company identity mapping have not been verified. CDB-COM-10 is tagged `@write` and remains excluded and blocked because the exact creation endpoint and safe one-request guard are unknown. No company write was executed. TypeScript passed; routine discovery found 105 read-only test entries across five browsers (21 each). CDB-COM-01 attendee count reconciliation and runnable CDB-COM-08/10 remain incomplete.
