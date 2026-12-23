# Attendees network cancellation review — 2026-12-23

## Actual MCP evidence

Playwright MCP used one approved login POST, then read-only navigation between `/contacts` and `/dashboard`. The browser route guard blocked other non-read requests. No attendee write was sent. Only sanitized request metadata is recorded here; no cookies, tokens, full headers, response bodies, or attendee values were retained.

| Route | Method / resource | Relevant request headers | Observed outcome and context |
| --- | --- | --- | --- |
| `/authorization` | GET / fetch; not a navigation request | `next-router-prefetch: 1`, `rsc: 1`, `accept: */*`; `purpose` and `sec-purpose` absent; referer path `/contacts` | HTTP 200 responses observed while Attendees remained usable. A cancellation for this route was previously observed in the browser test failure, but this MCP pass did not capture one with its headers. |
| `/media-library` | GET / fetch; not a navigation request | Same prefetch headers and referer | HTTP 200 responses observed. A cancellation for this route was previously observed in the browser test failure, but this MCP pass did not capture one with its headers. |
| `/templates` | GET / fetch; not a navigation request | Same prefetch headers and referer | HTTP 200 responses and `net::ERR_ABORTED` cancellations observed. The cancellations followed a main-frame request to leave `/contacts` for `/dashboard`; Attendees had loaded before navigation. |

Additional route JavaScript chunks were GET / script requests with no `next-router-prefetch` or `rsc` header. Some were canceled with `net::ERR_ABORTED` on navigation. Their prefetch purpose was not proven by the headers, so the monitor keeps them **unclassified failures** rather than ignoring them. Other Next.js route prefetches were also observed; classification is based on request evidence, not a route-name allowlist.

## Updated classification

The test monitor records a main-frame navigation request before evaluating cancellations. It treats a cancellation as an abandoned prefetch only when the request is same-origin GET fetch, is not a navigation or `/api/` request, has both verified prefetch headers, has a same-origin referer matching the page being left, and does not target the navigation destination. Known browser cancellation reasons remain required. Everything else fails: API and navigation failures as network failures; other non-API cancellations as unclassified cancellations requiring investigation. The route alone never determines harmlessness.

The three routes' prefetch purpose is supported by actual request headers. The harmlessness conclusion is limited to cancellation during navigation away from the originating page. Required resources or API requests remain failures, and expected UI/API assertions remain active.

## Validation and limits

TypeScript validation passed after the change. The Attendees suite was not executed because the approved single MCP authentication POST was consumed for this investigation. No simulated response is presented as actual API evidence. Live cancellation evidence with headers was captured for `/templates`; `/authorization` and `/media-library` cancellation handling relies on their observed prefetch headers plus the same navigation predicate, pending a run where those cancellations occur.
