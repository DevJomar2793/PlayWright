# CDB Landing page — read-only exploration

Date: 2026-12-28 (Asia/Manila)  
Target: `https://cdb.dev.ckt.ph/`, CDB Staging  
Method: Playwright MCP in a fresh unauthenticated browser context and the existing authenticated context. No forms, account actions, or non-read requests were submitted. This is exploration, not an automated test execution.

## Observed behavior

| Area | Evidence |
| --- | --- |
| Initial load | Actual navigation `GET /` returned HTTP 200 with title `SCA Contact Database`. The page remained at `/`. No `/api/` request, console error, failed network request, or blocked non-read request was observed in the fresh context. |
| Structure | One main landmark (`id=main`), one H1, one navigation landmark, five sections, one footer, no form or input. Five images were present and none was broken in the sampled load. These are snapshot counts, not fixed requirements. |
| Navigation | Skip to content linked to `#main`; Home and Back to top linked to `#page-top`; The workspace linked to `#workspace`; How it works and See how it works linked to `#how-it-works`. The anchor targets existed, and sampled clicks updated the URL hash. Log in and workspace calls to action linked to `/login`; clicking Log in displayed the login form at `/login`. |
| Keyboard skip | First Tab focused Skip to content. Enter updated the URL to `#main`. Focus then appeared on BODY, but the next Tab reached the main content's Open your workspace link, bypassing the header links in the sampled flow. Pointer clicking the offscreen skip link timed out; the keyboard path worked. This does not establish a confirmed accessibility defect. |
| Authenticated session | Visiting `/` in the existing authenticated context also returned HTTP 200 and showed the same H1 and Log in link. No automatic dashboard redirect was observed. Whether this is required behavior is unconfirmed. |
| Narrow viewport | At 390×844, Log in and the primary workspace call to action were visible; no document horizontal overflow was detected. Five images were present with no broken image detected. No mobile menu button was observed in this viewport. Other sizes/engines were not explored. |

The page did not expose a feature API contract during the observed initial load; actual HTTP navigation evidence is separate from any mocked response. No responses were mocked. No screenshots or page artwork were saved. Sanitized metadata is in [the evidence file](../../results/landing/sanitized-mcp-evidence-2026-12-28.json).

## Unresolved requirements and risks

- Confirm the intended landing experience for authenticated and unauthenticated users, including whether `/` should redirect after login.
- Confirm required navigation labels, destinations, section anchors, primary call to action, and whether the observed static content is an approved business oracle.
- Confirm keyboard/focus and accessibility expectations for the skip link; the sampled next-Tab behavior bypassed the header, but focus appeared on BODY immediately after activation.
- Confirm supported viewports and cross-browser matrix. Only one MCP browser at desktop and one narrow viewport were explored.
- Confirm whether images are decorative and should have empty alt text; the five sampled images had empty alt attributes. This is an accessibility requirement question, not a confirmed defect.
- Login success, account/session policy, and server rejection behavior belong to the separate Login plan and were not exercised here.

No confirmed application defect was established. No application source or automation script was changed.
