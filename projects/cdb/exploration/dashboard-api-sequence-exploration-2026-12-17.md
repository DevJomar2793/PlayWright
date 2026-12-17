# Dashboard navigation and API sequence — 17 December 2026

## Scope and method

Playwright MCP inspected the authorized CDB staging login and Dashboard only. Credential values, account identifiers, contacts, and template contents were not retained. This review was prompted by the preserved Edge run in `projects/cdb/results/2026-12-17T06-14-04-469Z-cdb-dashboard-1d3fb847/`.

## Observed sequence

Response and request listeners were registered on the login page **before** clicking Log in. The observed sequence was:

1. `POST /api/session/login` request and HTTP 200 response.
2. Browser moved directly to `/dashboard`.
3. Dashboard issued `GET /api/contacts`, `GET /api/templates`, `GET /api/mail/outbox`, `GET /api/sender`, and `GET /api/session` without a second navigation command.
4. The first outbox response returned HTTP 200, and its body was readable immediately on that dashboard load (2 bytes, an empty JSON array).

The recorded order confirms that a listener registered after `signIn()` returns cannot reliably capture the first Dashboard API responses. A second `page.goto('/dashboard')` can invalidate a response body from the previous document while code is still trying to read it. The preserved run reported `Network.getResponseBody: No resource with given identifier found` at `openEmptyOutbox()`'s delayed `response.json()` call in CDB-DASH-05 through CDB-DASH-08.

## Chart and layout checks

- The initial Last 7 days state had `aria-pressed="true"`, seven daily bar buttons, and the description `Daily sending activity over the last 7 days.`
- Selecting Last 30 days changed its pressed state to true, rendered 30 daily bars, and changed the description to `Daily sending activity over the last 30 days.`
- Selecting Last 7 days again restored the seven-bar state and description.
- At 1442 × 893 and 1280 × 800, the Dashboard sections inspected through their closest `section` elements had positive widths and stayed within the viewport. CDB-DASH-11's earlier geometry assertion evaluated immediately after resizing; its direct check can race with layout settling.

No application defect was confirmed by this review. The protocol error and transient geometry failure are script timing issues.
