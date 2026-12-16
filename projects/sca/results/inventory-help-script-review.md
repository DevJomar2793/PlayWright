# SCA Inventory Help Script Review

Reviewed December 16, 2026, after QA Engineer approval of the [plan](../plan/inventory-help-test-plan.md). Application tests have **not** been executed. The script uses the approved staging-only, pre-submission scope and never clicks the confirmation dialog's final **Submit** button.

## Reviewed files

- `tests/sca/inventory-help/inventory-help.spec.ts` — replaced the unasserted Codegen recording with independent Playwright cases SCA-IH-01 through SCA-IH-11. The SCA-IH-05, SCA-IH-06, and SCA-IH-07 data variants expand to 19 desktop test instances per browser.
- `tests/sca/inventory-help/playwright.config.ts` — exact feature-file discovery; inherited five desktop and two mobile projects, 60-second UI waits, project-specific results and report paths, and a unique run ID.
- `package.json` — registered the single matching `test:sca-inventory-help` command. The command accepts native Playwright arguments after `--`.
- `projects/sca/plan/inventory-help-test-plan.md` — recorded the plan approval state.

## Plan coverage and review findings

| Plan ID | Script coverage | Review finding |
| --- | --- | --- |
| SCA-IH-01 | Page response, URL, title, eight fields, action | Uses `SCA_BASE_URL` from the root environment configuration. Missing URL is an explicit blocked skip. |
| SCA-IH-02 | Codegen field order, two Tab focus moves, stored values and mask observation | SIC and phone values are recorded as observations across browsers because only Chromium behavior was explored. |
| SCA-IH-03 | Dialog content and controls, URL, no same-origin form POST | Request observer is attached before the click and excludes Cloudflare RUM. Final Submit is never clicked. |
| SCA-IH-04 | Cancel, retained fields, no same-origin form POST | Uses the same page and captured values across the dialog transition. |
| SCA-IH-05 | Six fresh-context required/invalid-email variants | Records feedback and dialog appearance. Exact messages and stage of enforcement are unconfirmed, so these are observational checks with a firm no-submission assertion. |
| SCA-IH-06 | Four fresh-context box-length/character variants | Asserts the confirmed five-character storage limit, records confirmation behavior, and makes no numeric-only assertion before the business rule is confirmed. |
| SCA-IH-07 | Recorded overflow and apparent mask-length SIC and phone values after blur in separate contexts | Detects post-entry changes and records actual masked values. Allowed formats remain unconfirmed. |
| SCA-IH-08 | Optional SIC #, Company, Name, and Notes empty; Notes populated across Cancel | Checks confirmation with SIC # empty, its retention after both cancellations, Notes retention, and no POST. Updated after the QA Engineer confirmed SIC # is optional. |
| SCA-IH-09 | Field and logo accessible names, keyboard order | Snapshot assertions are expected to flag the missing names observed in exploration; the finding is not suppressed. |
| SCA-IH-10 | Mobile viewport, all form controls, contact section, image loading and proportions | Routed only to `mobile-pixel-7` and `mobile-iphone-13` by `@mobile` project filters. |
| SCA-IH-11 | Page errors, failed requests, warnings across load, dialog, Cancel | Expected to expose the known `helper.js`, SweetAlert2, and `workerContactUs.js` messages. The assertions remain strict. |

The locators use the observed stable field IDs and accessible roles for actions and the dialog. All cases use Playwright's built-in fixtures, web-first UI assertions, and synthetic data. No credentials or tokens are embedded. Failure screenshots are written to `projects/sca/screen_shots/<run-id>/` and attached to the report. The HTML and JSON reports and other artifacts use separate locations under `projects/sca/results/<run-id>/`.

## Non-executing discovery

All five `--list` commands selected only `inventory-help.spec.ts`:

| Selection | Discovered instances |
| --- | ---: |
| Default: Chromium, Chrome, Edge, Firefox, WebKit | 95 |
| `--project=edge` | 19 |
| `--project=chrome --project=edge` | 38 |
| Both explicit mobile profiles | 2 |
| `--project="*"` | 97 |

The Playwright loader parsed the script and configuration during discovery. A separate `npx tsc` invocation did not finish because the local TypeScript compiler was unavailable to that command; it was stopped without running tests. Runtime behavior, actual browser availability, and report output remain unverified until execution is approved.

## Execution checkpoint

The script is ready for QA Engineer review. Do not execute application tests until the separate script execution approval. The approved plan's unresolved business rules remain open and should be resolved before turning their observations into pass/fail requirements.
