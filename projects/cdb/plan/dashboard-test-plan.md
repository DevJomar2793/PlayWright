# CDB dashboard test plan

- **Environment:** `CDB_BASE_URL` (`https://cdb.dev.ckt.ph/` during exploration)
- **Basis:** [Playwright MCP dashboard exploration, December 17, 2026](../exploration/dashboard-exploration-2026-12-17.md)
- **Status:** QA Engineer approved this plan in the conversation on December 17, 2026. Script review and execution approval remain separate workflow steps.

## Scope, data, and dependencies

Cover only the authenticated desktop `/dashboard` page: route protection, dashboard content, cards, activity chart, recent sends, sidebar and account controls, sender status, recent templates, media, layout, and API-to-UI consistency. Inspect link targets on the dashboard; destination-page workflows and any data-changing actions are outside scope.

Use the existing `CDB_BASE_URL`, `CDB_USERNAME`, and `CDB_PASSWORD` environment variables for an authorized test account. Start the signed-out route check in a fresh context. Sign in before each independent authenticated case or use an isolated authenticated state created from the same approved credentials. Do not expose account details, records, cookies, or tokens in results and screenshots. The observed dashboard had 69 attendees, 10 templates, and an empty outbox; these are sample values, **not** hardcoded expectations. Compare live UI values with responses from the same page load. API listeners must be registered before navigation or interaction.

Plan desktop execution on Chromium, Chrome, Edge, Firefox, and WebKit after script review and separate execution approval. Current exploration evidence is from a Playwright MCP desktop browser at 1442 × 893 and 1280 × 800. If credentials or a browser channel are unavailable, mark dependent coverage blocked and report the missing variable or browser name only. No authorized database access was available.

## Test cases

### CDB-DASH-01 — Signed-out dashboard route protection

**Priority:** P1

**Test steps and data:** In a fresh context with no saved session, navigate directly to `/dashboard` and observe the final URL and login content.

**Expected result:** The visitor is redirected to `/login`; authenticated dashboard content is not shown. Do not assert a specific redirect status because it was not established during exploration.

**Readiness:** Observed.

### CDB-DASH-02 — Signed-in dashboard shell and navigation

**Priority:** P1

**Test steps and data:** Sign in, open `/dashboard`, and inspect document title, H1, main region, header, sidebar, dashboard logo link, and active navigation state. Inspect the sidebar link targets without exercising their destination workflows.

**Expected result:** The page title is `SCA Contact Database`, the H1 is `Dashboard`, the dashboard navigation link has `aria-current="page"`, and the logo link points to `/dashboard` with an accessible name. Visible sidebar links have the paths recorded in the exploration and remain usable as links.

**Readiness:** Observed. Reconcile changed link inventory with the product before adding exact new-link expectations.

### CDB-DASH-03 — Sidebar campaign section and account menu

**Priority:** P2

**Test steps and data:** On the dashboard, open and close Email Campaigns; open and close the Admin account menu. Inspect menu item names and link targets. Do not activate Logout.

**Expected result:** The campaign control toggles `aria-expanded` and reveals Compose email, Campaigns, and Scheduled emails links with the observed `view` query parameters. The account control toggles `aria-expanded` and reveals Profile linking to `/profile` and a Logout control. Closing either menu hides its expanded content.

**Readiness:** Open and close behavior and link targets observed for both controls.

### CDB-DASH-04 — Summary totals match dashboard APIs

**Priority:** P1

**Test steps and data:** Register responses for `GET /api/contacts`, `GET /api/templates`, and `GET /api/mail/outbox` before opening the dashboard. Compare Total attendees with the contacts response total, Saved templates with the template array length, and the email summary counts with the outbox data. Inspect the Total attendees and Saved templates link targets.

**Expected result:** The three API responses succeed. Total attendees and Saved templates equal their live API values; their links point to `/contacts` and `/templates`. With an empty outbox, Emails sent and Needs attention show 0. For a populated outbox, exact aggregation rules need confirmation before asserting the derived sent and failed counts.

**Readiness:** Empty-outbox comparison observed. Populated-outbox aggregation is unverified.

### CDB-DASH-05 — Activity date ranges and empty chart

**Priority:** P1

**Test steps and data:** On a dashboard with an empty outbox, inspect the default date range and chart. Select Last 30 days, then Last 7 days. Check `aria-pressed`, the period description, daily bars, and empty state after each selection.

**Expected result:** Last 7 days is initially pressed. Each selection changes the pressed state and activity description to the selected period; the chart has the appropriate daily range and shows zero sent and failed counts with the “No sends in this period” empty state. No console error or failed dashboard API request occurs.

**Readiness:** Both periods and the empty chart were observed. A populated-outbox chart needs separate data and rule confirmation.

### CDB-DASH-06 — Daily chart filter and reset

**Priority:** P2

**Test steps and data:** Select Last 30 days, click one daily chart bar, inspect the selected bar and Recent sends filter state, then clear the day or all filters.

**Expected result:** The clicked bar has `aria-pressed="true"`; Recent sends shows the selected day and, with an empty outbox, “No matching sends.” Clear day or Clear filters removes the day selection and returns to the unfiltered empty state. The date shown must derive from the clicked bar, not a fixed calendar date.

**Readiness:** Day selection and filtered empty state observed; reset controls observed.

### CDB-DASH-07 — Recent sends search, status, and reset

**Priority:** P1

**Test steps and data:** Inspect the search textbox and status select. Enter a synthetic unmatched query, then clear it. Select Sent and Needs attention separately from the All statuses state. Reset with Clear filters after each filtered state.

**Expected result:** The select contains All statuses, Sent, and Needs attention. Filtered empty states say “No matching sends” and provide Clear filters; resetting restores “No email activity yet” when the outbox is empty. Search input accepts text and resets to empty. No send or data modification request occurs.

**Readiness:** Search, Sent, Needs attention, and reset behavior observed with an empty outbox.

### CDB-DASH-08 — Populated recent-send data and filters

**Priority:** P1

**Test steps and data:** With approved, non-sensitive fixture data containing at least one sent record and one record needing attention, compare displayed recent-send records and counts against `GET /api/mail/outbox`. Exercise matching and nonmatching searches, both status filters, both date ranges, a chart-day selection, and reset.

**Expected result:** The dashboard includes only records matching the active controls; counts, day bars, and visible records follow the confirmed product aggregation rules and the same-run API response. Reset restores the unfiltered records.

**Readiness:** **Blocked for exact scripting and execution** until representative outbox data and aggregation rules are available and explored. Do not seed mail or send messages solely to satisfy this case without separate authorization. Sorting and pagination are not assumed to exist.

### CDB-DASH-09 — Sender account status

**Priority:** P1

**Test steps and data:** Register `GET /api/sender` before dashboard load. Inspect the sender-account status and Manage authorization link without recording account identifiers.

**Expected result:** The response succeeds. When the live response reports `configured: true`, the dashboard shows Configured and Connection verified. Manage authorization points to `/authorization`. A `configured: false` state requires separate exploration before defining its exact UI text.

**Readiness:** Configured state observed; unconfigured state unverified.

### CDB-DASH-10 — Quick actions and recent templates

**Priority:** P2

**Test steps and data:** Inspect the three Quick actions and the visible Recent templates rows. Compare the saved-template total with the template API response and inspect the recent-row link patterns. Do not create, edit, or send anything.

**Expected result:** Quick actions point to `/send-mail?view=compose`, `/templates?create=1`, and `/media-library`. The three observed recent rows each expose edit and use-template links with an ID-specific path or query value; those IDs are not logged. The recent subset does not exceed the saved-template total.

**Readiness:** Observed with 10 templates and three recent rows. An empty-template state is unverified.

### CDB-DASH-11 — Dashboard desktop layout, images, and media inventory

**Priority:** P2

**Test steps and data:** At 1442 × 893 and 1280 × 800, inspect the dashboard's primary sections, horizontal overflow, logo resource completion and aspect ratio, and media elements.

**Expected result:** Core content and controls remain readable and usable without horizontal overflow or clipping. The visible logo loads with positive natural dimensions and retains its aspect ratio; its parent link has an accessible name. No video, audio, iframe, or embedded player appears in the observed dashboard design.

**Readiness:** Observed at both desktop sizes. Other desktop sizes and mobile are outside this plan.

### CDB-DASH-12 — Dashboard network and browser diagnostics

**Priority:** P2

**Test steps and data:** Before loading the dashboard, collect page errors, console errors, failed network requests, and dashboard API response statuses. Exercise one date and one recent-send filter.

**Expected result:** Required dashboard APIs succeed and no uncaught JavaScript error or unexplained failed request prevents rendering. Record CSS preload warnings separately from errors; the exploration observed warnings but no console errors.

**Readiness:** Observed in the exploration browser; other desktop browser projects need execution evidence.

## Review notes and approval checkpoint

- Use role and label locators identified in the exploration. Derive chart-day names from the current UI. Avoid fixed attendee, template, mail, and date values.
- Register API listeners before dashboard navigation or the action that triggers a request. Assert status and needed nonsecret response fields only. Keep credentials, profile data, contact details, template names, SMTP details, cookies, and request payloads out of artifacts.
- Keep each test independent. Use Playwright web-first assertions and shared timeouts. Do not add skips to hide missing data, missing credentials, or browser issues; report blocked coverage explicitly.
- Case 08 and the unconfigured sender/template states need further dashboard exploration with suitable approved data before their exact assertions can be scripted. Case 03 campaign-close and case 07 Sent selection were confirmed during script preparation.
- Present this plan for QA Engineer approval before creating `tests/cdb/dashboard/dashboard.spec.ts`. Script review and execution require their own later approvals under `AGENTS.md`.
