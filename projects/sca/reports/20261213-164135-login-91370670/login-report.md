# SCA login environment-blocked run

- Project / feature: SCA / login
- Environment: https://www-test.scrapcatapp.com/
- Run: `20261213-164135-login-91370670`
- Started: 2026-12-13 16:41:35 UTC / 2026-12-14 00:41:35 Asia/Manila
- Duration: 7.5 seconds
- Browser: Chromium headless; one worker; no retries
- Approval: QA Engineer approved the plan and scripts in this conversation.

## Outcome

The runner attempted 12 tests. All 12 were recorded as failed because Chromium could not start inside the execution sandbox. No login behavior was assessed in this attempt. QA classification: 12 environment-blocked cases, zero application passes or confirmed application failures. The two additional authenticated scenarios in the plan also remain blocked and were not scheduled.

Browser startup evidence reports `bootstrap_check_in ... Permission denied (1100)` in the macOS Mach port rendezvous service. This is an execution environment issue, not a login defect.

The unchanged suite was subsequently run outside the sandbox with tool approval and a new run ID. See the [application run report](../20261213-164230-login-1ec29a09/login-report.md).

## Evidence

- [Raw runner JSON](../../test-results/20261213-164135-login-91370670/results.json)
- [HTML report](html/index.html)
- Per-test startup error contexts are preserved alongside the JSON results.

No screenshots, traces, or videos were collected. This attempt must not be included as 12 login application defects or combined with the later run to inflate test coverage.
