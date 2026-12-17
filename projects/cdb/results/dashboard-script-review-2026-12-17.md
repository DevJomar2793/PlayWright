# CDB dashboard script review — 17 December 2026

## Scope checked

- Approved plan: `projects/cdb/plan/dashboard-test-plan.md`
- Script: `tests/cdb/dashboard/dashboard.spec.ts`
- Feature config: `tests/cdb/dashboard/playwright.config.ts`
- npm command: `test:cdb-dashboard`

## Coverage and findings

| Plan case | Script status | Review finding |
| --- | --- | --- |
| CDB-DASH-01 | Implemented | Fresh unauthenticated page checks redirect and login content. |
| CDB-DASH-02 | Implemented | Checks signed-in shell, active state, accessible logo link, and observed sidebar paths without navigating away. |
| CDB-DASH-03 | Implemented | Checks both menu open and close states, destinations, and Escape behavior; does not activate Logout. |
| CDB-DASH-04 | Implemented | Registers three API listeners before dashboard navigation and compares same-load totals; populated outbox aggregation is annotated as unverified. |
| CDB-DASH-05 | Implemented | Requires empty outbox and checks 7/30-day button counts, pressed states, descriptions, and zero-state chart. |
| CDB-DASH-06 | Implemented | Uses a live chart-day label, checks selected state and recent-send day, then clears it. |
| CDB-DASH-07 | Implemented | Uses synthetic unmatched search, checks reset and absence of data-changing API methods after the search. |
| CDB-DASH-08 | Implemented | Checks status options, Sent select, Needs attention card, pressed states, and reset. Does not assume a second card click toggles off. |
| CDB-DASH-09 | Implemented for configured sender | Checks `GET /api/sender` and configured UI. Unconfigured state is blocked pending exploration. |
| CDB-DASH-10 | Implemented for nonempty templates | Checks quick-action hrefs and paired recent-template link patterns without logging names or IDs. Empty-template state is blocked pending exploration. |
| CDB-DASH-11 | Implemented | Checks both explored desktop sizes, overflow, section geometry, logo loading and ratio, and absence of embedded media. |
| CDB-DASH-12 | Implemented | Registers diagnostics before sign-in, checks dashboard API statuses, and exercises period and search controls. |
| CDB-DASH-13 | Blocked in approved plan | No executable placeholder was added; representative outbox data and aggregation rules are required first. |

The script uses `CDB_` environment variables only, registers response waits before relevant actions, uses Playwright auto-waiting and web-first assertions, and shares the root 60-second UI timeouts. Failure screenshots capture only the activity chart to avoid exposing dashboard account and template identities. All application tests remain unexecuted.

## Non-executing discovery

| Selection | Result |
| --- | --- |
| `npm run test:cdb-dashboard -- --list` | 60 tests in one file: 12 each in Chromium, Chrome, Edge, Firefox, and WebKit. |
| `npm run test:cdb-dashboard -- --project=edge --list` | 12 Edge tests in one file. |
| `npm run test:cdb-dashboard -- --project=chrome --project=edge --list` | 24 tests in one file across Chrome and Edge. |
| `npm run test:cdb-dashboard -- --project=mobile-pixel-7 --project=mobile-iphone-13 --list` | No tests found, as the approved dashboard plan has no mobile cases. This discovery command exits 1; it is not an application-test failure. |

## Execution checkpoint

The scripts are ready for QA Engineer review. Do not execute application tests until the QA Engineer approves the reviewed script.
