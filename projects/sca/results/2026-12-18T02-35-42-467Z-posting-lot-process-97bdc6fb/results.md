# Posting LOT automation results

**Source:** [Preserved Playwright JSON](results.json), run `2026-12-18T02-35-42-467Z-posting-lot-process-97bdc6fb`. Started December 18, 2026, 02:35 UTC. This report describes that run only. It is not a result for the later script revision.

**Summary:** 7 Chromium test attempts: **1 passed, 6 failed, 0 skipped**. No Chrome, Edge, Firefox, WebKit, or mobile test attempt is present in this source run. No lot was created, offered, or cancelled by the scripted cases.

| Case | Browser | Status | Relevant result and evidence |
| --- | --- | --- | --- |
| SCA-LOT-01 — Seller entry and Create a LOT navigation | Chromium | Failed | Sign-in response listener timed out after 60 seconds. [Failure screenshot](../../screen_shots/2026-12-18T02-35-42-467Z-posting-lot-process-97bdc6fb/chromium-3289abbce3c4047246d3-2216dc3c0c9cabe06d47-0.png). |
| SCA-LOT-02 — Ready box rows and displayed totals | Chromium | Failed | Same sign-in response timeout; box checks were not reached. [Failure screenshot](../../screen_shots/2026-12-18T02-35-42-467Z-posting-lot-process-97bdc6fb/chromium-3289abbce3c4047246d3-b06526ef14f37a302639-0.png). |
| SCA-LOT-03 — Selecting and removing a box | Chromium | Passed | Playwright recorded a completed passing attempt. No failure screenshot applies. |
| SCA-LOT-04 — Empty selection | Chromium | Failed | Same sign-in response timeout; empty-selection action was not reached. [Failure screenshot](../../screen_shots/2026-12-18T02-35-42-467Z-posting-lot-process-97bdc6fb/chromium-3289abbce3c4047246d3-64312b4a4754948e993d-0.png). |
| SCA-LOT-05 — Create confirmation dismissal | Chromium | Failed | Same sign-in response timeout; confirmation was not reached. [Failure screenshot](../../screen_shots/2026-12-18T02-35-42-467Z-posting-lot-process-97bdc6fb/chromium-3289abbce3c4047246d3-1de2b62a644269b8d9e1-0.png). |
| SCA-LOT-12 — Cancel LOT dialog dismissal | Chromium | Failed | Same sign-in response timeout; pending lot was not reached. [Failure screenshot](../../screen_shots/2026-12-18T02-35-42-467Z-posting-lot-process-97bdc6fb/chromium-3289abbce3c4047246d3-8a106db07cff1c2d64ef-0.png). |
| SCA-LOT-15 — Required requests and console errors | Chromium | Failed | Same sign-in response timeout; the intended request and console checks were not reached. [Failure screenshot](../../screen_shots/2026-12-18T02-35-42-467Z-posting-lot-process-97bdc6fb/chromium-3289abbce3c4047246d3-8713472cb7fd4b11a7b4-0.png). |

## Failure assessment

All six failures stopped in the shared sign-in helper while waiting for `POST /api/web/signin`. A successful attempt for SCA-LOT-03 shows the seller flow was reachable in this run. The intermittent sign-in response timeout is treated as a **script readiness issue**, pending a rerun of the revised helper; these failures do not establish an application defect in the later case steps. The helper was changed after this run to wait for the page's sign-in click handler. That change has no execution evidence yet.

## Unexecuted planned coverage

SCA-LOT-06 through SCA-LOT-11 and SCA-LOT-13 were deferred from scripting under the read-only scope. SCA-LOT-14 was scripted for mobile projects but was not included in this Chromium-only run. All planned cases on Chrome, Edge, Firefox, and WebKit, and both mobile projects, remain **not executed** in this source run. They are not counted as passed, failed, skipped, or blocked here. Dedicated QA boxes and approval are still needed for data-changing cases.

The screenshots above are the original redacted failure captures attached to this run. The preserved JSON and project-local artifacts remain the source evidence. The older root `playwright-report/index.html` predates this run and must not be used as its report.
