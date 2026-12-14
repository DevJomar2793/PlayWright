# SCA login script review — revised plan

Status: awaiting QA approval before executing this revision.

The user approved the revised login plan in this conversation. The updated script implements the ready cases 01–12. Cases 13–15 remain blocked because staging rejected the configured account as unknown during exploration.

## Changes reviewed

- Cases 02–04 verify field values before submission and assert the exact message in `#logRes`, visibility, placement below Password, absence of a popup, the homepage URL, and a visible login button. The existing no-sign-in request check remains bounded by completed inline validation.
- Cases 05 and 07 additionally verify the OK button's exact text. Case 06 verifies the observed response body, dialog heading and message, signup destination, dismissal after its transition, and the homepage URL.
- The known whitespace-feedback and password accessible-name assertions continue to expose the observed defects. Ready cases use independent Playwright contexts and synthetic invalid data, with response listeners attached before API-backed submissions.

## Verification

Non-executing discovery through `npm run test:sca-login -- --list --reporter=line` listed 60 tests in one file, comprising 12 each for Chromium, Chrome, Edge, Firefox, and WebKit. Explicit Edge discovery listed 12 tests in that file. These checks loaded the updated script and verified command scope. Runtime assertions await execution approval.

## Approval checkpoint

The shared root configuration now sets UI actions, navigation, and assertions to 60 seconds with a 180-second overall test budget. Non-executing discovery verified inherited action/navigation and overall test timeouts for this spec on the five desktop projects. The assertion setting was checked in the shared configuration. Application execution awaits review approval.

Review the updated [login spec](../tests/login.spec.ts) against the [approved plan](../test-plans/login-test-plan.md). After script approval, execute `npm run test:sca-login` for all five desktop browsers or append a `--project` selection. Preserve the configured run-specific results and HTML output. Report cases 13–15 as blocked coverage outside the ready suite.

## Previous revision history

The following record describes earlier revisions and their execution approvals.

# SCA login script review

- Project: SCA
- Feature: login
- Date: 2026-12-14 (Asia/Manila)
- Status: QA Engineer approved scripts in this conversation; execution authorized.
- Plan approval: user approved `login-test-plan.md` in this conversation.
- Inputs: [approved plan](../test-plans/login-test-plan.md), [exploration](../exploration/login-exploration.md).
- Script: [login.spec.ts](../tests/login.spec.ts).
- Configuration: [SCA Playwright config](../playwright.config.ts).

## Coverage and findings

- All approved cases 01–12 are implemented. Independent contexts, AAA organization, semantic locators, web-first assertions, and no fixed waits are used.
- Cases 13–14 are not scripted or silently counted as passing/skipped tests. They remain blocked in the plan pending secure authenticated exploration and confirmation of expected behavior.
- API response listeners are registered before submission. Invalid-user cases check HTTP 200, business status 404, the observed response message, and visible popup feedback. Required-field cases observe sign-in requests only through completion of inline validation; this is explicitly a bounded check.
- Whitespace case checks required-field feedback, with soft assertion so observed API errors can also be checked. If the client prevents a whitespace request, no API response is required. If submitted, HTTP 422 and both required-field messages are checked.
- Cases 08 and 12 intentionally retain correct-behavior expectations for known issues LOGIN-OBS-01 and LOGIN-OBS-02. They may fail if those issues remain. Assertions were not weakened and cases were not marked as expected failures.
- Related-link cases follow visible links, verify the document response and destination form, and do not submit recovery, signup, or contact forms. Duplicate recovery/contact links are scoped to visible elements.
- Only approved synthetic invalid inputs are used. No supplied username/password is read by this initial script scope. Tests require `SCA_BASE_URL`; missing, malformed, or unauthorized environment values block the cases with value-free reasons. Cases 13–14 will require credential validation when added.
- Root configuration and existing scripts were preserved. A project-specific configuration reuses dotenv loading and restricts discovery to SCA login / Chromium, with one worker and zero retries.
- Results and JSON output use `projects/sca/test-results/<run-id>/`; HTML uses `projects/sca/reports/<run-id>/html/`. A UTC timestamp plus random suffix identifies each run, shared across workers. Optional `SCA_LOGIN_RUN_ID` is a runner identifier, not a credential; reuse of a completed run's ID is not permitted. Normally let the configuration generate it.
- Screenshots, traces, and videos are disabled for this scope. No storage-state files or credential payload logging are configured.

## Verification performed

Non-executing Playwright discovery:

```sh
npx playwright test --config=projects/sca/playwright.config.ts --project=sca-chromium --list --reporter=line
```

Discovery loaded the TypeScript script and configuration and listed 12 tests in one file for `sca-chromium`. No browser tests were executed. This verifies loading/discovery, not runtime assertions or full TypeScript type checking; a standalone TypeScript compiler is not installed.

`SCA_BASE_URL` was rechecked without printing values and is now populated. Earlier exploration recorded it as empty; that historical finding is preserved. Account validity and authenticated behavior remain unverified.

## Approved execution

QA approved script execution. Approved command:

```sh
npx playwright test --config=projects/sca/playwright.config.ts --project=sca-chromium
```

Before execution, verify the environment is still authorized and the generated output locations are unique. Discovery does not authorize or replace script approval. Execution results and report links are recorded in the run-specific reports after completion; screenshots, traces, and videos remain disabled.

## Execution follow-up

The approved scripts were executed without modification. The [full-run report](../reports/20261213-164230-login-1ec29a09/login-report.md) records 7 passed and 5 failed. A [targeted unchanged rerun](../reports/20261213-164418-login-a2b5b88e/login-report.md) records 1 passed and 2 failed. The [initial sandbox attempt](../reports/20261213-164135-login-91370670/login-report.md) was blocked by Chromium launch permissions. Cases 13–14 remain blocked. No material script changes or assertion weakening occurred.
