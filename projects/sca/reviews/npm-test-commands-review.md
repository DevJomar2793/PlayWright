# SCA npm test commands review

- Project: SCA
- Date: 2026-12-14 (Asia/Manila)
- Scope: migrate npm registration to one command per automation script; application tests unchanged.
- Authorization: user requested `test:<project>-<feature>` naming and terminal argument forwarding.

## Current setup

`npm run test:sca-login` runs only `projects/sca/tests/login.spec.ts`. Use `-- --headed`, `-- --debug`, `-- --project=sca-chromium`, or `-- --grep "required-field"` on the same command. There are no suite, mode, browser, or report aliases. Browser choices remain limited to the project's configured browser projects.

The runner forwards Playwright options and sets a project-specific exact-file match in shared configuration. Extra positional filters cannot widen that match. Configuration, test-list, and output overrides are rejected to maintain file scope and project artifact separation. Existing SCA results and reports were preserved.

`npm run sync:test-commands` registers real scripts and removes only recognized generator-owned entries, including the old convention. Unrelated commands are preserved, conflicts fail without writing, and repeated synchronization is idempotent. Future script creation must run this maintenance command as required in AGENTS.md.

## Verification

- Non-executing discovery: default, headed, and debug options each listed 12 tests in the login file only.
- Browser-project selection plus `--grep required-field` listed four tests in that file.
- Temporary isolated fixtures verified migration, preservation of unrelated commands, registration of new features/projects, idempotence, and rejection of conflicts.
- A temporary fixture containing login, login-extra, other, and CDB login scripts confirmed exact-file selection. Adding a positional filter for another script yielded zero tests; it did not expand scope.
- Configuration/output override attempts were rejected. CommonJS helper syntax checks passed.

No application tests, browsers, or report servers were executed after this configuration change. No new application results or HTML reports were generated. Existing test-plan and script-execution approval checkpoints remain in force.

To view a report, use `npx playwright show-report projects/sca/reports/<run-id>/html` directly.
