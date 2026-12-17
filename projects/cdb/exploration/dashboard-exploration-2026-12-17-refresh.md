# CDB dashboard exploration — 17 December 2026

## Scope and method

- **Page:** `https://cdb.dev.ckt.ph/dashboard` only. Login was used solely to access the dashboard; destination-page workflows were not explored.
- **Reference:** `prompts/dashboard-exploration.md` and the earlier dashboard exploration preserved in commit `2285631`.
- **Method:** Manual Playwright MCP inspection in an isolated browser context with the authorized CDB test account. No Playwright Test Runner script was executed and no application data was changed.
- **Desktop viewports:** 1442 × 893 and 1280 × 800. The account identifiers and template names shown in the browser were omitted from this report and screenshots.

## Access, content, and controls

| Area | Current observation |
| --- | --- |
| Access | A fresh visit to `/dashboard` redirected to `/login`. After sign-in, the URL was `/dashboard`, the document title was `SCA Contact Database`, and the page had an H1 of `Dashboard`. |
| Sidebar and header | Main navigation contained Dashboard, Attendees, Companies, Tradeshows, Users, Templates, Email Campaigns, Authorization, and Media Library. The Dashboard link had `aria-current="page"`. The accessible logo link resolved to `/dashboard`. The account control was labelled `Admin account menu`. |
| Email Campaigns menu | The button set `aria-expanded="true"` when opened and exposed Compose email (`/send-mail?view=compose`), Campaigns (`/send-mail?view=campaigns`), and Scheduled emails (`/send-mail?view=scheduled`). Clicking it again closed the list. |
| Account menu | Opening it set `aria-expanded="true"` and exposed Profile (`/profile`) and a Logout button. Escape closed the menu and returned `aria-expanded="false"`. Logout was not activated. |
| Summary cards | Total attendees displayed 69 and linked to `/contacts`; Saved templates displayed 10 and linked to `/templates`. Emails sent and Needs attention displayed 0. The latter two are buttons; selecting them applies the corresponding recent-send status filter and `aria-pressed` state. |
| Activity period and chart | Last 7 days was initially pressed. Selecting Last 30 days pressed that control, changed the description to the last 30 days, and rendered 30 accessible daily bar buttons. The chart showed 0 sent and 0 failed, with `No sends in this period`. |
| Chart day filter | Clicking the first visible 30-day bar pressed that bar and showed its date in Recent sends. The empty result changed to `No matching sends`. `Clear selected day` removed the selected day and restored the unfiltered empty state. The date came from the live chart; it is not a fixed test expectation. |
| Recent sends | Initially showed 0 and `No email activity yet`. The search textbox accepted a synthetic unmatched query, producing `No matching sends` and `Clear filters`. Clearing restored the empty state. The status select offered All statuses, Sent, and Needs attention. Selecting Sent produced the filtered empty state; clicking Needs attention in the summary cards selected that status. |
| Sender account | The section showed Configured and Connection verified, consistent with the API configuration flag. Manage authorization linked to `/authorization`. Account and server identifiers were omitted. |
| Quick actions | Write an email linked to `/send-mail?view=compose`; Create a template linked to `/templates?create=1`; Browse your images linked to `/media-library`. These links were inspected without following them. |
| Recent templates | Three rows were visible. Each had an edit link using `/templates/<id>/edit` and a use-template link using `/send-mail?template=<id>`. Names and IDs were omitted. View all templates linked to `/templates`. |
| Other links | Sidebar destinations were `/contacts`, `/companies`, `/tradeshows`, `/users`, `/templates`, `/authorization`, and `/media-library`. Recent sends also exposed View campaigns (`/send-mail`) and Compose an email (`/send-mail?view=compose`). Destination workflows were outside scope. |
| Tables and modals | The empty outbox displayed an empty state instead of a record table; sorting, pagination, and row actions could not be inspected. No dashboard modal appeared during the explored interactions. |

## API and data comparison

The requests below were observed through Playwright MCP's network inspection after sign-in. No sensitive response fields were retained.

| Request | Response | UI comparison |
| --- | --- | --- |
| `GET /api/session` | HTTP 200 | Authenticated dashboard was available. No session details were recorded. |
| `GET /api/contacts` | HTTP 200; response `total` was 69 | Total attendees displayed 69. |
| `GET /api/templates` | HTTP 200; response array length was 10 | Saved templates displayed 10. |
| `GET /api/mail/outbox` | HTTP 200; response array was empty | Emails sent, Needs attention, Recent sends, and the chart all displayed zero or their empty state. |
| `GET /api/sender` | HTTP 200; `configured` was `true` | Sender account displayed Configured and Connection verified. |

The dashboard's search and filter interactions were observed against an empty outbox. No populated send record was available to verify matching, aggregation, sorting, or pagination. No authorized database access was available, so database reconciliation was not attempted.

## Layout, images, media, and browser signals

- At 1442 × 893, the document width was 1427 pixels; at 1280 × 800, it was 1265 pixels. Neither viewport had horizontal document overflow. At 1280 pixels, Email activity and Recent sends occupied the main column, while Sender account, Quick actions, and Recent templates occupied the adjacent column without crossing the viewport edge.
- The two dashboard logo image elements completed loading with positive natural dimensions. One was visible at the checked desktop sizes (68 × 68 rendered and natural pixels); the alternate logo was hidden. Both had empty alt text, and the parent dashboard link supplied the accessible name. No clipping or aspect-ratio distortion was observed.
- No `video`, `audio`, `iframe`, `embed`, or `object` element appeared on the dashboard. Media playback controls were therefore not applicable.
- Playwright MCP reported zero console errors and no failed or HTTP 4xx/5xx request in the inspected dashboard request list. Repeated warnings said three Next.js CSS files were preloaded but not used shortly after load. Rendering continued; no functional defect was confirmed from these warnings.
- No confirmed data mismatch, broken image, clipped content, or functional dashboard bug was found in this session. The second click on an already selected Needs attention card did not clear the filter; the product rule for that action is unconfirmed, so this is not classified as a defect.

## Locator candidates

- Dashboard heading: `getByRole('heading', { name: 'Dashboard', level: 1 })`
- Main navigation: `getByRole('navigation', { name: 'Main navigation' })`
- Account menu: `getByRole('button', { name: 'Admin account menu' })`
- Activity range: `getByRole('button', { name: 'Last 7 days' })` and `getByRole('button', { name: 'Last 30 days' })`
- Recent sends search: `getByRole('textbox', { name: 'Search recent sends' })`
- Status filter: `getByRole('combobox', { name: 'Filter sends by status' })`
- Clear day: `getByRole('button', { name: 'Clear selected day' })`
- Clear filters: `getByRole('button', { name: 'Clear filters' })`
- Daily chart bars: accessible button names contain the displayed day and sent/failed counts; derive a locator from the current chart rather than a fixed date.

## Screenshot evidence

- [30-day activity chart with a selected day](../screen_shots/dashboard-exploration-20261217-refresh/email-activity-selected-day.png)
- [Recent sends with a day filter](../screen_shots/dashboard-exploration-20261217-refresh/recent-sends-day-filter.png)
- [Unfiltered empty state at 1280 pixels](../screen_shots/dashboard-exploration-20261217-refresh/recent-sends-empty-1280.png)

These are exploration screenshots, not test-execution screenshots. They exclude the sender account and template details.

## Automation coverage to consider after planning approval

- Signed-out redirect and signed-in dashboard shell.
- Card totals against responses captured during the same page load.
- Activity period, daily bar selection, status cards, search, and reset behavior with the current empty outbox.
- Sidebar and account menu open/close behavior, link targets, layout, and logo loading.
- Populated-send counts, rows, chart, and filter results after representative approved data and aggregation rules become available.

This is exploration only. No test plan or automation script was created or executed.
