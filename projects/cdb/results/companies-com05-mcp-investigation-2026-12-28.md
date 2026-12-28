# CDB-COM-05 — read-only MCP investigation

Historical investigation under the former Page 2 retention requirement. The later approved search reset-and-restoration rule supersedes that expectation; CDB-COM-05-D01 is closed as a requirement change. See the [updated investigation](companies-com05-automation-investigation-2026-12-28.md).

Environment: approved CDB Staging account and Chromium MCP browser, 1440×900. One bounded authentication POST established a temporary session; it was separate from the Companies write budget. Its temporary state file was removed after exploration. Actual company data came from authenticated `GET /api/companies` HTTP 200. A non-read route guard was active; no company write was attempted. No automation test was run.

The API returned 12 companies during this snapshot, so Page 2 was available with the approved nine-card page size. Dynamic queries derived from the actual company names yielded 10 and 11 matching API records, respectively. Both leave Page 2 valid. Names, IDs, query text, logos, and raw responses were kept in memory only.

| Action starting on Page 2 | Approved expectation | MCP observation |
| --- | --- | --- |
| Enter first query (10 matches) | Stay on Page 2; range 10–10, one matching card. | Indicator moved to Page 1; range 1–9, nine cards. Those cards matched the API-derived Page 1 slice. |
| Restore Page 2, then change query (11 matches) | Stay on Page 2; range 10–11, two matching cards. | Indicator moved to Page 1; range 1–9, nine cards. Those cards matched the API-derived Page 1 slice. |
| Restore Page 2, then clear search | Stay on Page 2; range 10–12, three cards. | Indicator stayed on Page 2; range 10–12, three cards matching the API-derived slice. |

An independent reproduction using another dynamically selected query with 11 matches again moved Page 2 to Page 1 on entry; clearing returned to Page 2. The URL had no `page` query parameter during that reproduction. No console error, failed request, or blocked write was observed. The search actions in the first probe triggered no additional API request; the observed filtering was client-side. The displayed cards were accurate for the page actually selected, but the page selection contradicted the approved retention rule.

**Potential defect CDB-COM-05-D01, priority P1:** entering or changing a search keyword resets a still-valid Page 2 to Page 1. The clear behavior was different in the sampled flow. The exact frontend cause is unverified. A valid failing regression test should retain the Page 2 expectation; do not adjust it to the observed reset. The case where filtering leaves fewer than two pages remains blocked pending an approved fallback rule and was not tested here.

No screenshot was saved because company names and logos may identify customers. The evidence above uses only counts, ranges, statuses, and mismatch results. The new automation has not been executed, so this is an MCP finding rather than a Playwright Test result.
