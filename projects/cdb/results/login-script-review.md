# CDB login script review — 2026-12-16

## Scope and approval

Reviewed `tests/cdb/login/login.spec.ts` and its feature configuration against the [approved login plan](../plan/login-test-plan.md) and [Playwright MCP exploration](../exploration/login-exploration.md). This is a static review and non-executing test discovery only. No application test was run.

## Review findings

- All 13 approved case IDs are present once in the login spec. The script uses the observed email and password labels with exact matching, named buttons and links, web-first checks, and fresh Playwright contexts supplied by the test runner.
- The login helper attaches the response listener before clicking, checks the JSON request shape without printing values, checks HTTP 200/401 response contracts, and verifies one login POST after the UI outcome. Negative cases also check that `/dashboard` remains guarded.
- Required-field cases check native validity and focus and verify no login POST. Native validation wording was observed in Chromium but is not hardcoded across other browser engines.
- CDB-LOGIN-13 uses only synthetic values with JavaScript disabled and asserts that no credential query parameters exist. Exploration confirmed the current application violates this expectation, so this case is expected to fail until the application is fixed. It is neither skipped nor weakened.
- The feature config inherits the shared 60-second UI settings and five desktop projects. It uses a unique run directory with sibling `artifacts/` and `html/` folders, plus machine-readable results. Failure screenshots are masked on the login page; authenticated-page screenshots are withheld to avoid sensitive account data. Traces and videos are disabled for this credential-bearing feature.
- `package.json` already contained exactly one `test:cdb-login` entry pointing to the new feature config. No duplicate command was added. `.env` remains ignored, and `.env.example` has the required CDB variable names.

## Non-executing verification

- `npm run test:cdb-login -- --list`: 65 discovered cases, 13 per desktop browser, one file.
- `npm run test:cdb-login -- --project=chromium --list`: 13 cases, one file.
- `npm run test:cdb-login -- --project=chrome --project=edge --list`: 26 cases, one file.
- Discovery compiled the spec and selected only the CDB login feature. No pass or fail outcomes are claimed from discovery.

## Execution risks and next checkpoint

The previously confirmed credential-in-URL defect makes CDB-LOGIN-13 a likely failure. The other four desktop browser engines have not yet been explored or executed for this feature; browser-specific native validation and route behavior need actual execution evidence. Configured credentials and browser installations must be available for dependent cases. The QA Engineer must approve this script before execution under `AGENTS.md`.
