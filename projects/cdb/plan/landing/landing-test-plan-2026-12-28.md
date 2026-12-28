# CDB Landing page — proposed test plan

Status: **proposed; awaiting business-rule approval**. Source: [read-only exploration](../../exploration/landing/landing-overview-2026-12-28.md). No automation was generated or executed for this plan.

Prerequisites: approved CDB Staging URL and expected public/authenticated routing rules. Use fresh unauthenticated contexts for public checks and a separately approved authenticated session for logged-in checks. Register navigation, response, console, and request-failure listeners before actions. Avoid recording page artwork or credentials in reports.

| ID | Priority | Steps and data | Expected result / oracle | Network and risk | Status |
| --- | --- | --- | --- | --- | --- |
| CDB-LAND-01 | P1 | Open `/` in a fresh unauthenticated context; inspect title, landmarks, heading, content sections, and major links. | Landing page loads with approved structure and content. Exact copy and section counts need confirmation. | Actual navigation GET/status and console checks; no write. | Read-only; business oracle pending. |
| CDB-LAND-02 | P1 | Activate Home, The workspace, How it works, See how it works, and Back to top links. | URL hashes and visible section targets match approved navigation map. | No API or write expected under current observation; confirm requirement. | Read-only; proposed. |
| CDB-LAND-03 | P1 | Activate Log in and workspace calls to action in fresh contexts. | Approved destination appears and is operable. Current `/login` destination is observed, not yet approved. | Read-only navigation; do not submit credentials. | Read-only; proposed. |
| CDB-LAND-04 | P1 | Tab to Skip to content, press Enter, then Tab. | Keyboard users bypass navigation according to approved accessibility rule; focus/scroll behavior is verified explicitly. | Read-only; record focus target without sensitive content. | Read-only; proposed. |
| CDB-LAND-05 | P2 | Verify loaded images, accessible alternative text, and layout. | Images load and alt semantics match approved decorative/informative classification. | Avoid image snapshots; report broken count. | Read-only; alt oracle blocked. |
| CDB-LAND-06 | P1 | Visit `/` from an approved authenticated session. | **Blocked:** confirm whether landing or workspace redirect is intended for signed-in users. | Read-only; do not sign in merely for this scenario without separate authorization. | Routing requirement blocked. |
| CDB-LAND-07 | P2 | Check mobile, tablet, desktop, and configured Chromium, Chrome, Edge, Firefox, WebKit projects. | Approved links and calls to action remain accessible without overflow/clipping. | Read-only; viewport/browser matrix requires confirmation. | Proposed. |
| CDB-LAND-08 | P2 | Check unavailable-network and broken-asset states if requirements specify them. | Approved fallback behavior appears without exposing internal errors. | Use mocks only if approved and label them MOCKED. | Error-state oracle blocked. |

Approval boundary: confirm content, routing, accessibility, and viewport expectations before generating functional assertions. Login POST and session mutations remain outside this plan. Do not infer requirements from the current page implementation. Follow `AGENTS.md` for subsequent script implementation and execution.
