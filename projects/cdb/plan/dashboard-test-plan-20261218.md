# CDB dashboard test plan — 2026-12-18

Status: proposed; awaiting QA approval. [Exploration](../exploration/dashboard-exploration-20261218.md).

Prerequisites: CDB_BASE_URL/CDB_USERNAME/CDB_PASSWORD in root .env; validate target against https://cdb.dev.ckt.ph. Use one bounded credentialed session, no retries or repeated login loops. Keep secrets, session artifacts and record identifiers out of evidence. Only read-only dashboard checks proposed. Database validation and send/edit/create/authorization actions excluded.

Browser proposal: Chromium for initial authenticated investigation; other desktop projects and explicit mobile profiles after scope review. Current evidence is one local Chromium browser plus unauthenticated MCP. No cross-browser certification claimed.

Generated data: unique synthetic search markers and controlled whitespace/boundary strings, with non-sensitive run seed. Use existing authorized records for populated activity; do not generate real messages.

## CDB-DASH-01 — Access boundary

Priority: P1. Write risk: no writes authorized.

Steps/data: Visit /dashboard in a fresh unauthenticated context; monitor session GET and redirect.

Expected / requirement status: Observed loading status then /login; inspect safe business body, not HTTP alone.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-02 — Authenticated structure

Priority: P1. Write risk: no writes authorized.

Steps/data: Sign in once using .env; inspect dashboard headings, sections and controls.

Expected / requirement status: Observed sections render at /dashboard; no profile/secret data captured.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-03 — Summary API reconciliation

Priority: P1. Write risk: no writes authorized.

Steps/data: Capture actual dashboard reads before loading; compare card totals with confirmed response fields.

Expected / requirement status: Blocked until endpoint/schema mapping observed; do not hardcode current counts.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-04 — Activity date range

Priority: P1. Write risk: no writes authorized.

Steps/data: Switch Last 7 days and Last 30 days; inspect selected state, bars, totals and reads.

Expected / requirement status: Exact date inclusivity/timezone and source data require confirmation.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-05 — Activity summaries and chart

Priority: P2. Write risk: no writes authorized.

Steps/data: Activate sent/attention summaries and date bars without retrying messages.

Expected / requirement status: Document filter/detail behavior; click effects and expected totals unconfirmed.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-06 — Recent-send search

Priority: P1. Write risk: no writes authorized.

Steps/data: Try empty, unique no-match, whitespace and boundary query values without writing records.

Expected / requirement status: Confirm search fields, trimming, empty/no-match wording and limits before assertions.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-07 — Status filter

Priority: P1. Write risk: no writes authorized.

Steps/data: Inventory actual options; select each with search/date combinations.

Expected / requirement status: Confirmed option contract and populated fixture needed; no invented statuses.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-08 — Empty activity state

Priority: P1. Write risk: no writes authorized.

Steps/data: Inspect current zero-activity account, then reset local filters.

Expected / requirement status: Observed No email activity yet; distinguish initial empty and filtered empty states.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-09 — Navigation and quick actions

Priority: P1. Write risk: no writes authorized.

Steps/data: Verify hrefs and safe destination landing only; stop before create/edit/send.

Expected / requirement status: Observed routes resolve; Create template may initiate state, so inspect before activation.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-10 — Menus and keyboard

Priority: P2. Write risk: no writes authorized.

Steps/data: Inspect navigation, campaign/account menu toggles, focus, Escape and labels.

Expected / requirement status: Menu actions and keyboard model unverified; no logout or account change without scope.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-11 — Recent templates

Priority: P2. Write risk: no writes authorized.

Steps/data: Inspect cards, accessible edit/compose names and href mapping without editing.

Expected / requirement status: Require readable safe fixture mapping; do not persist record IDs in reports.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-12 — Responsive resources

Priority: P2. Write risk: no writes authorized.

Steps/data: Check 1440×900 and 390×844; inspect geometry, logo fit, mobile menu and action reachability.

Expected / requirement status: No measured document overflow; image intent/clipping and full keyboard behavior require review.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-13 — Failure and loading states

Priority: P2. Write risk: no writes authorized.

Steps/data: After mapping reads, simulate browser-local failures and loading; restore requests.

Expected / requirement status: Label mocked evidence; error wording and recovery contract unverified.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

## CDB-DASH-14 — Populated activity and permissions

Priority: P1. Write risk: no writes authorized.

Steps/data: Use an existing authorized activity fixture and role-specific accounts.

Expected / requirement status: Blocked: no such fixtures/role expectations confirmed. Do not send email or alter permissions to create coverage.

Dependencies/API/evidence: use confirmed read endpoints and safe fields only; record HTTP and business result alongside UI. Unconfirmed behavior remains blocked until exploration/requirements resolve it. Capture sanitized evidence.

Execution: not run. Approve the plan before scripting; retain explicit blocked coverage and never infer API success from a card rendering.
