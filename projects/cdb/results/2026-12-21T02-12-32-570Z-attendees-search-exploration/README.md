# Attendees search exploration evidence

Exploration only; no Playwright Test execution or new executable scripts. Approved target: `https://cdb.dev.ckt.ph/contacts`. Credentials were read locally without retaining them. Each local Chromium context allowed one login POST and blocked every other non-read method. Contexts were closed after use.

Evidence precedence:

1. `stable-observations.json`: final investigation using explicit current-page changes and condition-based table/filter/pagination stability. Use this evidence for functional conclusions.
2. `observations.json`: initial inventory, request status/schema, control attributes, synthetic boundaries, viewport focus/overflow and cropped screenshots. Initial pagination/filter row counts and immediate reset snapshots are provisional and superseded by the final evidence.
3. `follow-up.json`: preliminary recheck that still produced inconsistent snapshots. Do not classify defects or infer filter semantics from these snapshots.

The final stability method samples the table, current page, filter selection and search value at 100ms intervals until three consecutive comparisons are equal, bounded to 10 seconds per wait. Page navigation additionally waits for the current page to change. This does not establish an exact application debounce time, latency benchmark or product requirement.

Private fixture values and raw contact responses are not retained. Evidence contains counts, booleans and synthetic queries. Screenshots are tightly cropped to the synthetic search input or empty-state text. No general page screenshots, traces, video, auth state or database access were used. MCP separately verified that unauthenticated access redirects to login; its runtime had no access to local credentials, so authenticated investigation used local Chromium.
