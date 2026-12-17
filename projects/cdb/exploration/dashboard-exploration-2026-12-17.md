# CDB dashboard exploration — 17 December 2026

## Scope and method

- URL: `https://cdb.dev.ckt.ph/dashboard`
- Reference: `prompts/dashboard-exploration.md`
- Method: desktop Playwright MCP browser exploration with authorized CDB test credentials. No automated test was executed and no application data was changed.
- Viewports checked: 1442 × 893 and 1280 × 800.

## Observed dashboard behavior

| Area | Observation |
| --- | --- |
| Access | Opening `/dashboard` without a session redirects to `/login`. After sign-in, the dashboard loads with the title “SCA Contact Database” and an H1 of “Dashboard”. |
| Header and sidebar | The dashboard link is marked `aria-current="page"`. The logo links to `/dashboard` and its parent link has an accessible name. The “Email Campaigns” button expands to show Compose email, Campaigns, and Scheduled emails. The account menu opens and closes; it contains Profile and Logout. Logout was not activated. |
| Summary cards | Total attendees showed 69 and links to `/contacts`. Saved templates showed 10 and links to `/templates`. Emails sent and Needs attention both showed 0. The latter two are buttons. |
| Date range and chart | “Last 7 days” is initially selected. “Last 30 days” updates the activity heading and chart to 30 days and sets `aria-pressed="true"`. Selecting a daily bar applies a day filter to Recent sends; the selected bar has `aria-pressed="true"`. “Clear day” and “Clear filters” appear for the filtered empty state. |
| Recent sends | Initially shows 0 records and “No email activity yet”. Search accepts text. The status select has All statuses, Sent, and Needs attention. Selecting Needs attention or entering a nonmatching query shows “No matching sends” and a Clear filters control. Clearing filters restores the unfiltered empty state. No table, sorting, or pagination is displayed with the empty outbox. |
| Sender account | Shows “Configured” and “Connection verified”, consistent with the sender API configuration flag. The account details are omitted here. A Manage authorization link targets `/authorization`. |
| Quick actions | Read-only inspection found Write an email (`/send-mail?view=compose`), Create a template (`/templates?create=1`), and Browse your images (`/media-library`). Their actions were not submitted. |
| Recent templates | Three template rows are visible. Each has an edit link and a use-template link. Names and IDs are omitted from this report. The full saved-template count is 10, so this section is a recent subset. |
| Other dashboard links | Sidebar targets include `/contacts`, `/companies`, `/tradeshows`, `/users`, `/templates`, `/authorization`, and `/media-library`. Dashboard links also target `/send-mail` and `/send-mail?view=compose`. Link targets were recorded from the DOM; flows on other pages are outside this exploration. |
| Layout and media | At both desktop viewports, the document had no horizontal overflow; inspected sections did not overflow horizontally. Two logo image elements loaded: one visible and one hidden for the responsive layout. Their rendered and natural aspect ratios matched. Both images have empty `alt` text; the enclosing dashboard link supplies the accessible name. No video, audio, iframe, or other embedded media was present. |

## API and data checks

| Request | Observed response | Dashboard comparison |
| --- | --- | --- |
| `GET /api/session` | HTTP 200 | Authenticated dashboard became available after sign-in. Response content was not used for a data assertion. |
| `GET /api/contacts` | HTTP 200; `total: 69`, 69 contacts in response | Total attendees card: 69 — matched. |
| `GET /api/templates` | HTTP 200; 10 templates in response | Saved templates card: 10 — matched. |
| `GET /api/mail/outbox` | HTTP 200; empty array, including repeated reads during filter interaction | Emails sent: 0; Needs attention: 0; Recent sends: 0; chart bars: 0 — consistent with an empty outbox. |
| `GET /api/sender` | HTTP 200; `configured: true`, `has_password: true` | Sender account showed Configured and Connection verified. No SMTP secret or account detail was retained. |

The observed search, status, date range, and chart filters operated on the empty outbox. No matching record was available to verify inclusion or exclusion of populated sends. No database connection or authorized read-only database access was available, so database reconciliation was not performed.

## Browser signals and issues

- The dashboard API requests inspected above returned HTTP 200. No browser console errors were observed.
- Console warnings concerned Next.js CSS files preloaded but not used shortly after page load. They did not prevent dashboard rendering. No dashboard functional bug was confirmed from these warnings.
- No confirmed dashboard data mismatch, broken image, clipped content, or failed request was found in this session.

## Useful locators for a later plan

- Dashboard heading: `getByRole('heading', { name: 'Dashboard', level: 1 })`
- Navigation: `getByRole('navigation', { name: 'Main navigation' })`
- Account menu: `getByRole('button', { name: 'Admin account menu' })`
- Date range: `getByRole('button', { name: 'Last 7 days' })` and `getByRole('button', { name: 'Last 30 days' })`
- Recent sends search: `getByRole('textbox', { name: 'Search recent sends' })`
- Status filter: `getByLabel('Filter sends by status')`
- Chart bar: button accessible names include the date and sent/failed counts; select by its accessible name or the activity section and `button[title*="Click to filter"]`.
- Filter reset: `getByRole('button', { name: 'Clear filters' })` and `getByRole('button', { name: 'Clear day' })` when present.

## Evidence

- [Email activity empty state](../screen_shots/dashboard-exploration-20261217/email-activity-empty-state.png)
- [Recent sends empty state](../screen_shots/dashboard-exploration-20261217/recent-sends-empty-state.png)

These screenshots contain only the dashboard sections shown; account and template details were excluded.

## Coverage to consider after approval to plan

- Authentication redirect and signed-in dashboard access.
- Card totals reconciled to API responses.
- Date range, chart-day, search, status, and reset behavior with populated outbox data.
- Empty-state text and controls for each filter combination.
- Sidebar expansion, account-menu controls, dashboard link destinations, and desktop layout/logo loading.

Populated send rows, sorting, pagination, campaign actions, profile/logout flows, other destination pages, mobile layout, and database values remain unverified within this dashboard-only exploration.
