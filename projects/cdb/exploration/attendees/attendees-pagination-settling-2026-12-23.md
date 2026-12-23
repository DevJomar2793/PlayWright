# CDB Attendees pagination settling — 2026-12-23

Read-only Playwright MCP investigation in the authenticated Staging `/contacts` page. No attendee write or automation test was executed. Output was limited to pagination metadata and boolean row comparisons; attendee values stayed in memory.

- After navigation, the `All attendees` heading appeared before contact rows and pagination were ready. At that moment the numbered Page 1 and Next controls were disabled. Waiting for data rows revealed the footer's `Showing 1–8 of 86 attendees` summary and an enabled Next control. The count is a point-in-time observation.
- From page 1, Next produced current Page 2, `Showing 9–16 of 86 attendees`, eight rows, and a row sequence different from page 1. A separate authenticated GET `/api/contacts` returned HTTP 200; the page-2 eight-column sequence matched its second eight-record slice in this observation. API order is not declared a business requirement.
- Numbered controls exposed the last page as Page 11. Selecting it produced `Showing 81–86 of 86 attendees`, six rows, disabled Next and enabled Previous.
- The prior search/filter follow-up captured one transient row count immediately after clearing search. Waiting for selected option, URL and expected page state yielded the settled filtered view. The revised unfiltered helper therefore waits on the page indicator, numeric range, total and displayed row count together, then performs the existing full eight-column multiset check.

The numeric footer and last numbered page provide independent UI evidence for page count. Filtered pagination and reset behavior remain blocked pending approved business rules. No application defect is confirmed.
