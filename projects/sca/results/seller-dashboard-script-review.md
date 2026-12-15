# SCA Seller Dashboard Script Review

Reviewed against the [approved test plan](../plan/seller-dashboard-test-plan.md) and [exploration report](../exploration/seller-dashboard-exploration.md). The script is awaiting execution approval.

| Reviewed area | Finding |
| --- | --- |
| Scope | The spec implements all ten approved cases. Sidebar and account destination links use in-place actionability checks. The spec exercises the account caret and lot switch without performing destination workflows or record changes. |
| Staging URL | Playwright's base URL and the dashboard's navigation and response checks derive from the repository-root `.env` setting `SCA_BASE_URL`. |
| Readiness and data | The spec registers response listeners before triggering requests and waits separately for the dashboard shell and loaded records. Reconciliation captures the current test's response, checks unique record identifiers, and reports mismatch counts without private API values. |
| Listing switch | The spec waits for the selected mode's response and the previous row to leave the rendered list before checking the new count. This also covers a switch between modes with equal response counts. |
| Browser coverage | Desktop defaults to Chromium, Chrome, Edge, Firefox, and WebKit. Mobile case 12 is selected only by the configured mobile profiles. |
| Evidence | Trace, video, and raw screenshots are disabled for this authenticated feature. Failure screenshots mask account and data content and are written under the project's screenshot run folder. Test artifacts and the HTML report use sibling directories under the unique run directory. |
| Deferred coverage | Session termination, true empty states, direct database reconciliation, and the unresolved lot appraisal calculation remain pending as documented in the plan. |

## Verification

Strict TypeScript checking passed. Playwright discovery found 45 instances across the five desktop projects, nine on Edge alone, 18 across Chrome and Edge, and two across the configured mobile profiles. Each selection resolved to the Seller Dashboard spec. Browser runtime behavior remains pending an approved test run.
