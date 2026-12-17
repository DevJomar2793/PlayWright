# CDB dashboard test plan

- **Page:** `https://cdb.dev.ckt.ph/dashboard`
- **Basis:** [Playwright MCP dashboard exploration, 17 December 2026](../exploration/dashboard-exploration-2026-12-17-refresh.md)
- **Status:** QA Engineer approved this plan in the conversation on 17 December 2026. Script review and execution approval remain separate workflow steps.

## Scope, data, and dependencies

Cover only the desktop dashboard: route protection, authenticated content, navigation controls, summary cards, activity chart, recent sends, sender status, quick actions, recent templates, layout, media inventory, and dashboard API comparisons. Inspect link destinations through their `href` values; do not follow links into other page workflows, activate Logout, send mail, or modify data. Use fresh browser contexts or isolated authenticated state so cases remain independent.

Use the authorized staging environment through `CDB_BASE_URL`, `CDB_USERNAME`, and `CDB_PASSWORD` in the root `.env`. If a required value is absent, report its **name only** and mark dependent cases blocked. Never record credentials, cookies, sender identifiers, contact details, template names or IDs, request bodies, or tokens in reports or evidence. Desktop execution is intended for Chromium, Chrome, Edge, Firefox, and WebKit after script review and execution approval. The exploration used one Playwright MCP desktop browser at 1442 × 893 and 1280 × 800; cross-browser behavior is not yet established.

The observed environment had an empty outbox, 69 attendees, and 10 templates. These are **observations, not fixed test data or expected totals**. Capture relevant `GET /api/contacts`, `GET /api/templates`, `GET /api/mail/outbox`, and `GET /api/sender` responses before dashboard navigation and compare UI with the responses from the same load. Confirm status codes and only the needed nonsecret response fields. No authorized read-only database access was available, so database validation is outside this plan. Populated-outbox rules remain unconfirmed and are called out in CDB-DASH-13.

## Test cases

### CDB-DASH-01 — Signed-out dashboard route protection

**Priority:** P1

**Steps and data:** Open `/dashboard` directly in a fresh context without stored session data. Observe the final URL and visible page.

**Expected result:** The browser reaches `/login`; the authenticated dashboard H1 and workspace statistics are absent. Do not require a particular redirect HTTP status, which was not established during exploration.

**Readiness:** Observed.

### CDB-DASH-02 — Signed-in dashboard shell and sidebar links

**Priority:** P1

**Steps and data:** Sign in with the configured CDB account, open `/dashboard`, and inspect title, H1, main region, accessible logo link, active Dashboard navigation state, and visible sidebar link destinations. Do not enter destination workflows.

**Expected result:** URL is `/dashboard`; title is `SCA Contact Database`; H1 is `Dashboard`; Dashboard navigation link has `aria-current="page"`; the accessible logo link resolves to `/dashboard`. Sidebar links point to the observed `/contacts`, `/companies`, `/tradeshows`, `/users`, `/templates`, `/authorization`, and `/media-library` paths.

**Readiness:** Observed. Review any changed navigation inventory before changing exact destination expectations.

### CDB-DASH-03 — Sidebar and account menu controls

**Priority:** P2

**Steps and data:** Open and close Email Campaigns. Open the Admin account menu, inspect its items, then close it with Escape. Do not activate Logout or Profile.

**Expected result:** Email Campaigns toggles `aria-expanded` and reveals links to `/send-mail?view=compose`, `/send-mail?view=campaigns`, and `/send-mail?view=scheduled`. The account menu toggles `aria-expanded`, exposes Profile linking to `/profile` and a Logout button, and closes with Escape.

**Readiness:** Observed.

### CDB-DASH-04 — Summary totals agree with dashboard APIs

**Priority:** P1

**Steps and data:** Register response listeners before opening the signed-in dashboard. Read `GET /api/contacts`, `GET /api/templates`, and `GET /api/mail/outbox`. Compare live response totals with the four summary cards; inspect the two linked card destinations.

**Expected result:** Required responses succeed. Total attendees equals the contacts response `total` and links to `/contacts`. Saved templates equals the template array length and links to `/templates`. When the outbox is empty, Emails sent and Needs attention both show 0. For a populated outbox, exact sent/failed aggregation is deferred to CDB-DASH-13.

**Readiness:** Empty-outbox comparison observed; do not hardcode 69 or 10.

### CDB-DASH-05 — Activity range and empty chart boundaries

**Priority:** P1

**Steps and data:** With an empty outbox, inspect the default 7-day range and chart. Select Last 30 days, then Last 7 days. Count accessible daily bar buttons and inspect period text, pressed states, and chart empty state.

**Expected result:** Last 7 days is initially pressed and has seven daily bars. Last 30 days becomes pressed, updates the description to 30 days, and has 30 daily bars. Switching back restores the 7-day state. Both ranges show zero sent/failed and `No sends in this period` for an empty outbox.

**Readiness:** Both range controls and empty chart observed. Date labels must derive from the current page date, not fixed calendar values.

### CDB-DASH-06 — Chart day selection and reset

**Priority:** P2

**Steps and data:** With an empty outbox, select Last 30 days. Click one accessible daily bar. Inspect the selected bar, Recent sends day indicator, and empty state. Click Clear selected day.

**Expected result:** The clicked bar has `aria-pressed="true"`. Recent sends shows that same live day and `No matching sends`. Clearing the day removes the day indicator and pressed bar and restores `No email activity yet` when no other filter is active.

**Readiness:** Observed. Derive the day from the clicked control.

### CDB-DASH-07 — Recent-send search and clear filters

**Priority:** P1

**Steps and data:** With an empty outbox, enter a synthetic unmatched string into Search recent sends. Inspect the result and click Clear filters.

**Expected result:** Search accepts text; the filtered empty state says `No matching sends` and provides Clear filters. Clearing empties the search field and restores `No email activity yet`. No data-changing request occurs.

**Readiness:** Observed for an empty outbox. Matching search behavior requires populated data.

### CDB-DASH-08 — Recent-send status select and summary card filters

**Priority:** P1

**Steps and data:** With an empty outbox, inspect status options. Select Sent, clear filters, then click the Needs attention summary card. Inspect select value, pressed card, empty state, and reset.

**Expected result:** The select offers All statuses, Sent, and Needs attention. Selecting Sent or clicking Needs attention applies that status, presses the corresponding summary card, and shows `No matching sends` for an empty outbox. Clear filters restores the unfiltered empty state. Do not assert that clicking an already selected summary card toggles it off; that rule is unconfirmed.

**Readiness:** Sent selection and Needs attention card selection observed.

### CDB-DASH-09 — Sender status agrees with API

**Priority:** P1

**Steps and data:** Register `GET /api/sender` before dashboard load. Inspect its nonsecret `configured` flag, the sender status text, and Manage authorization link.

**Expected result:** Response succeeds. When `configured` is `true`, the dashboard shows Configured and Connection verified; Manage authorization points to `/authorization`. If `configured` is `false`, record the state for further exploration before setting exact text expectations.

**Readiness:** Configured state observed; unconfigured state unverified. Omit sender identity and server details from evidence.

### CDB-DASH-10 — Quick actions and recent templates

**Priority:** P2

**Steps and data:** Inspect the three Quick actions, View all templates, and visible Recent templates rows without following links. Capture `GET /api/templates` before load and compare its array length with the saved total and recent-row count.

**Expected result:** Quick action destinations are `/send-mail?view=compose`, `/templates?create=1`, and `/media-library`. View all templates points to `/templates`. Each visible recent row has an edit link matching `/templates/<id>/edit` and a use-template link matching `/send-mail?template=<same-id>`. The recent-row count does not exceed the live saved-template count. Do not assert fixed template names or IDs.

**Readiness:** Three recent rows were observed with a saved total of 10. Empty-template presentation is unverified.

### CDB-DASH-11 — Desktop layout, logo, and media inventory

**Priority:** P2

**Steps and data:** At 1442 × 893 and 1280 × 800, inspect core dashboard sections, horizontal document overflow, visible logo loading and aspect ratio, accessible logo-link name, and media elements.

**Expected result:** Core sections and controls remain within the viewport and readable with no horizontal document overflow or obvious overlap/clipping. The visible logo has positive natural dimensions and retains its aspect ratio; its parent dashboard link is accessible. No video, audio, iframe, embed, or object player appears in the observed dashboard design.

**Readiness:** Observed at both desktop sizes. Mobile is outside scope.

### CDB-DASH-12 — Dashboard request and browser diagnostics

**Priority:** P2

**Steps and data:** Before dashboard navigation, collect page errors, console errors, failed requests, and status codes for dashboard APIs. Exercise one period change and one recent-send filter.

**Expected result:** Required dashboard APIs succeed; no uncaught JavaScript error or unexplained failed request prevents dashboard rendering or filter use. Record CSS preload warnings separately from errors; the exploration observed warnings without a functional failure.

**Readiness:** Observed in the Playwright MCP browser; desktop browser projects remain to be run.

### CDB-DASH-13 — Populated outbox rows, totals, and filters

**Priority:** P1

**Steps and data:** With approved, non-sensitive representative outbox records that include sent and attention-needed outcomes, compare displayed summary counts, chart bars, recent rows, matching and nonmatching searches, status filters, day selection, range changes, and reset with `GET /api/mail/outbox` from the same load.

**Expected result:** Rows and aggregates follow confirmed product rules and active filters; reset restores the unfiltered records. Exact formulas, sorting, pagination, and row behavior require product confirmation and exploration with representative data before scripting.

**Readiness:** **Blocked for exact scripting and execution.** The observed outbox was empty, and aggregation and populated-row rules were not established. Do not send mail or seed data solely for this case without authorization.

## Review checkpoint

Use role and label locators from the exploration, Playwright web-first assertions, and same-load API responses. Keep test data and screenshot evidence free of credentials and account or template identifiers. The QA Engineer should approve this plan before scripting; script review and execution approval are later checkpoints.
