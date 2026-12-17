# Dashboard race fix script review — 17 December 2026

## Review against the approved plan

- `signIn()` now registers requested Dashboard response listeners before clicking Log in. It reads requested JSON bodies when each response arrives and returns stored status/body values after the automatic Dashboard navigation.
- `openDashboard()` and `openEmptyOutbox()` no longer call `page.goto('/dashboard')` after login. They retain the Dashboard HTTP 200 check through a context-associated `page.request.get()` that does not navigate the page. `openEmptyOutbox()` still checks the outbox HTTP 200 status and array body before running chart or filter assertions.
- CDB-DASH-04, CDB-DASH-09, CDB-DASH-10, and CDB-DASH-12 use the same pre-login capture. Their HTTP status, response shape, UI comparison, and diagnostic assertions remain in place. CDB-DASH-05 through CDB-DASH-08 still require an empty outbox and keep their original chart, activity range, search, and filter assertions.
- CDB-DASH-11's existing overflow and section geometry requirements now use `expect.poll()` after viewport changes so the assertion waits for the responsive layout to settle. It still requires both checks to become true.
- The first authorized Edge run after the response fix exposed a CDB-DASH-05 locator collision: the Emails sent summary card also contained “Last 7 days.” The period controls are now scoped to the accessible Activity period group with exact button names. The initial run is retained as evidence; the five-run stability check starts after this locator correction.
- Only the signed-out route case intentionally calls `page.goto('/dashboard')` directly. No fixed waits, API mocks, application-source edits, or hardcoded credentials were added.

`npm run test:cdb-dashboard -- --project=edge --list` still discovers 12 tests in the Dashboard script. This is non-executing discovery. The user authorized the five repeated affected-test runs and full suite rerun in this request.
