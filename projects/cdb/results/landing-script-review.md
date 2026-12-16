# CDB landing script review

Review date: December 16, 2026. The QA Engineer approved the [landing test plan](../plan/landing-test-plan.md) before scripting. This is a script review and discovery record; no application test has been executed.

## Coverage and configuration

- The new `tests/cdb/landing/landing.spec.ts` covers approved cases CDB-LP-01 through CDB-LP-11. Navigation, workspace CTAs, and viewport checks have separate concrete tests while retaining their plan IDs.
- The feature configuration uses the shared Chromium, Chrome, Edge, Firefox, and WebKit projects. It reads `CDB_BASE_URL` from the root dotenv configuration, scopes discovery to `landing.spec.ts`, and places artifacts, HTML, and JSON results in sibling paths under a unique `projects/cdb/results/<run-id>/` directory.
- Failure screenshots are written under `projects/cdb/screen_shots/<run-id>/`. The test does not use credentials or visit authenticated pages.
- `package.json` adds exactly one command, `test:cdb-landing`, for this script.

## Non-executing checks

- `npm run test:cdb-landing -- --list`: 95 tests, 19 per desktop browser, in one file.
- `npm run test:cdb-landing -- --project=chromium --list`: 19 Chromium tests in one file.
- `npm run test:cdb-landing -- --project=chrome --project=edge --list`: 38 tests in one file.
- No application test run or browser compatibility result is claimed by discovery.

## Review notes

- The preview has all panel text in the DOM, so cases assert the selected tab and matching panel visibility together.
- Scroll animation checks use observed start and end states, with no assertion on an unverified pixel threshold. The narrow illustration crop remains an observation pending design clarification.
- Image checks wait for lazy loading before checking natural dimensions. Link checks wait for the final route or hash. The diagnostics case records warnings and canceled prefetches separately from required-resource failures.
- Cross-browser interaction and the exact behavior of scroll animations remain to be established by approved execution. The script has no intentional skips for application failures; missing or invalid `CDB_BASE_URL` is reported as an environment block.

The script is ready for QA Engineer review and the separate execution approval required by `AGENTS.md`.
