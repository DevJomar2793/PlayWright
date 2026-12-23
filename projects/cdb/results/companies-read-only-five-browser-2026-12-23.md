# CDB Companies read-only execution — 2026-12-23

Environment: approved `https://cdb.dev.ckt.ph/` Staging account. Feature run ID: `517b46d3-2a57-47f7-ad20-a86e9084bc47`. Command: `npm run test:cdb-companies -- --workers=1`. One worker, zero retries, desktop viewport 1440 × 900. Actual authenticated API and browser reads; no mocked Companies responses. The setup used its approved single login POST. Company feature requests were guarded read-only; no company write was transmitted. HTML evidence: [Playwright report](../../../test-results/html-report/index.html).

| Browser | CDB-COM-01 | CDB-COM-02 | CDB-COM-06 | CDB-COM-07 | Total |
| --- | --- | --- | --- | --- | --- |
| Chromium | Passed | Passed | Passed | Passed | 4 passed |
| Chrome | Passed | Passed | Passed | Passed | 4 passed |
| Edge | Passed | Passed | Passed | Passed | 4 passed |
| Firefox | Passed | Passed | Passed | Passed | 4 passed |
| WebKit | Passed | Passed | Passed | Passed | 4 passed |

Result: **20 passed, 0 failed, 0 skipped, 0 retried** in 43.5 seconds. The targeted Chromium run also passed 4/4 in 8.6 seconds before the full run. CDB-COM-03–05 and CDB-COM-08–10 remain blocked/not run pending business rules, fixtures, or write authorization; the unconfirmed portions of CDB-COM-02, -06, and -07 remain outside automated assertions as documented in the plan.

Historical execution issue: the first targeted attempt could not launch Chromium in the sandbox. An escalated attempt then reached Playwright but failed all four cases before test steps because the config generated a different run ID in setup and worker processes, causing missing authentication-state files. No Companies assertion or company write ran in that attempt. The feature command now creates one run ID in its parent process and passes it to all Playwright processes; TypeScript validation, discovery (20 tests), targeted Chromium (4 passed), and the five-browser run (20 passed) followed. This was an automation configuration defect, not an application defect.

Privacy: passing assertions and report annotations contain statuses, counts, and static labels only. Screenshots, traces, and video were disabled for this customer-data feature. Failed-run logs showed only static test names and file paths for the configuration error. No company names, IDs, or logo filenames are included in this result document.
