# CDB-COM-04 repeated internal spaces — failure investigation

Environment: approved CDB Staging account. Evidence: actual authenticated `GET /api/companies`, read-only Playwright MCP UI comparison, and targeted Chromium automation. No company write was sent. Company names, IDs, and query text remain redacted from this document.

## Result and classification

The saved five-browser run `3dbba0b0-175a-4d2d-9a6c-bc0f11b4ede4` failed the **same repeated-internal-space case in Chromium, Chrome, Edge, Firefox, and WebKit**. Its `.last-run.json` records five failed test IDs. The targeted Chromium reruns `8cf9805a-70bc-463e-a776-46e197f2acc2` and `f91f71d2-d6eb-4a3a-9fff-644a34f21b7d` each failed the same case. No retries or write requests were used for these targeted runs.

Potential application defect **CDB-COM-04-D01**, priority P2: the approved business rule keeps internal spaces exactly as entered for case-insensitive company-name contains matching. A dynamically selected existing name had one internal space; the test added a second space. The input retained the repeated spaces. The actual API dataset yielded **0 literal matches**, while the UI showed **1 card**. Collapsing the query's repeated spaces in memory yielded **1 API match**, and that record's displayed name/count pair matched the UI card. The same mismatch occurred in all five browsers. This is evidence that the UI normalizes repeated internal spaces contrary to the approved rule; the precise implementation remains unverified.

Reproduction: read the authorized Companies dataset; select an existing name containing an internal space; enter the same name with that internal gap doubled in `Search companies`; compare UI cards with a literal case-insensitive contains filter over the API records. Expected: zero matching cards for the sampled fixture. Actual: one card. Do not hardcode the fixture or use its name in reports.

## Automation and privacy changes

The expected result was **not changed**. The automation now reports sanitized `expected`, `displayed`, and visible-card counts when the expected search count disagrees with the UI, instead of a generic poll timeout. The targeted Chromium failure reported `expected=0; displayed=1; visibleCards=1`. Playwright's automatic Copy prompt page snapshot was disabled for Companies runs because its failure context contained card controls that could expose company names. The later targeted failure artifact had no page snapshot or Edit-card lines; the test still failed and retained the sanitized assertion and source location. This privacy setting applies only to the Companies runner.

TypeScript and discovery validation are required after these changes. CDB-COM-04-D01 remains open pending an application fix or a revised approved business rule. Other CDB-COM-04 cases are not changed by this investigation; their individual results should be read from their execution report rather than inferred from the five failures alone.

## 2026-12-28 requirement revision — closure pending

The developer confirmed that a company search query may contain **two consecutive internal ASCII spaces** and still match the same name gap with one space. The proposed revised expected result for the sampled scenario is one matching card, reconciled against the actual API record multiplicity. The test now normalizes exactly that doubled query gap in its expected-data model and page-settling check; it still compares names case-insensitively, trims query edges, and leaves other internal whitespace literal. The affected test is renamed to `CDB-COM-04 two consecutive internal spaces search follows approved contains matching`.

**CDB-COM-04-D01 status: pending closure on business approval.** If the developer-confirmed rule is approved as the business requirement, the historical UI behavior is compliant and D01 should be closed as a requirement mismatch rather than an application defect. The historical five-browser failures and targeted reruns above remain valid records of execution under the former expectation. The revised case has not been executed, and this addendum does not claim a pass. Behavior for three or more internal spaces and stored names with doubled spaces remains unconfirmed.

## 2026-12-28 business approval and closure

The user approved the developer-confirmed two-consecutive-internal-space rule. **CDB-COM-04-D01 is closed as a requirement mismatch, not an application defect.** The five-browser and targeted failures above remain historical results under the former expectation. The revised test has not been executed and has no pass result yet. Three-or-more-space and stored-double-space behavior is still unconfirmed.
