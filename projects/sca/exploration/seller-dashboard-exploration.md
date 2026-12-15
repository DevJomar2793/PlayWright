# SCA Seller Dashboard Exploration

Explored SCA staging on December 15, 2026. Scope followed the current [Seller Dashboard reference](seller-dashboard.md). Playwright MCP verified that the public entry point returned HTTP 200 and showed Log in. The MCP runtime could not access the workspace’s `.env`, so authenticated checks ran in local Playwright Chromium with the configured seller credentials. Sign-in and Seller Account selection served as prerequisites. This report covers the dashboard itself and the targets of its links.

## Navigation and loading

Valid credentials reached `/account_selection` after `POST /api/web/signin` returned HTTP 200. The visible Seller Account option opened `/dashboard` with HTTP 200. The Seller Dashboard title appeared before the two data sections finished loading. Use the title for shell readiness and the relevant response and rendered rows for data readiness.

| Element | Locator or observed structure |
| --- | --- |
| Seller Account option | `getByText('Seller Account', { exact: true }).filter({ visible: true })` |
| Dashboard title | `#DashboardSpan` contains “Seller Dashboard”. The exact-text title locator returned no visible match because the title container includes additional text. |
| Dashboard link | `getByRole('link', { name: 'Dashboard', exact: true }).filter({ visible: true })` targets `/dashboard`. |
| Account dropdown | `#User .ArrowSetting` opens `#Settings`. |
| Yards loaded rows | `#DashboardYardResults > .DashboardResultList:visible` |
| Lots for Sale loaded rows | `#DashboardYardResults_LFS > .DashboardResultList:visible` |
| Lots for Sale switch | `#DashboardSpanLabel_b label.switch-dashboard` is the click target. Its checkbox input exposes the checked state. |

## Displayed records and API reconciliation

The two data sections use lists inside divs. The row locators exclude headers, subtotals, adjacent separator elements, and the observed loading placeholder. Read display columns by class because rows contain spacer elements. A verified empty-data account or fixture was unavailable, so the final empty-state message and its structure remain unverified.

| Section | Displayed columns |
| --- | --- |
| Yards | Yard, # of Boxes, # of Units, # of Units Appraised, Appraisal Value, Appraisal Complete? |
| Lots for Sale | LOT, # of Boxes, # of Units, # of Units Appraised, Appraisal Value, Sold Amount, # of Bids, Status |

- All 3 yard API entries matched 3 rendered rows by `yard_city_nickname` in the sampled account. Box, unit, appraised-unit, and appraisal-value fields matched per row. Their subtotals matched the API and the displayed rows. The “Appraisal Complete?” display rule remains unverified.
- All 19 NEW-mode lot entries matched 19 rendered rows by `LotCode`. Box count, unit count, appraisal value, and bid count matched on all rows. Sold Amount matched on 11 rows and was blank for the other 8, where the API returned zero. These subtotals matched the API and displayed rows.
- Appraised-unit counts matched `Result.NumberOfUnitsAppraised` on 18 of 19 lot rows. The displayed subtotal matched the displayed-row sum and differed from the direct API sum. The endpoint also returned a `ListAppraised` array. Its relationship to the differing display value remains unverified, so the discrepancy is an observation pending the display rule.
- Observed lot status mappings include 4 → “ACCEPTING BIDS”, 5 → “PENDING”, and 7 → “SOLD”. Combined box and unit totals matched the sum of both subtotals. Combined sold amount and bid totals matched the lot subtotals. Yard appraised units and appraisal value were zero in the sample, so their combined formulas remain unverified.

## Lots for Sale switch

| Action | Observed result |
| --- | --- |
| Open Dashboard | The checkbox started checked and labeled NEW. `GET /api/v5/listoflot_for_sale` returned HTTP 200 and 19 `Result` entries rendered as 19 rows. |
| Toggle off | The checkbox became unchecked and labeled OLD. `GET /api/v4/listoflot_for_sale/…` returned HTTP 200. Its 21 `list_of_yard` entries corresponded to 21 lot rows, and the lot subtotal changed. |
| Toggle on again | The checkbox became checked and labeled NEW again. The v5 endpoint returned HTTP 200 and the lot list returned to 19 rows. |

The yard section retained three rows through both changes. The lots temporarily disappeared while the switch reloaded its data. Treat the sampled counts as evidence and compare future checks with the response from the same run.

## Dashboard requests

| Request | HTTP | Observed response |
| --- | --- | --- |
| `GET /dashboard` | 200 | Dashboard document. |
| `GET /api/v3/listofyard_per_user/…` | 200 | Seller-scoped `list_of_yard` array. Private URL segments and field values are omitted. |
| `GET /api/v5/listoflot_for_sale` | 200 | Numeric `Status` and arrays `Result` and `ListAppraised`. |
| `GET /api/v4/listoflot_for_sale/…` | 200 | OLD-mode response with a `list_of_yard` array. |
| `GET /api/v4/pgm_logs/` | 200 | Numeric `status` and a `result` array. |
| `GET /holidays.txt` | 200 | Dashboard-phase resource. |

No dashboard console error, uncaught JavaScript error, or failed dashboard request was observed during the viewport recheck. One request aborted during the sign-in transition, and the dashboard still loaded.

## Navigation and account menu

- The Dashboard link was visible and passed Playwright’s clickability check. Marketplace, Create a LOT, View My LOTS, and Edit Workers exposed `/mp/marketplace`, `/create_lot`, `/edit_lot`, and `/edit_worker` as their targets. The sidebar also displayed LOT Documents, View Specific Box#, View Boxes, Box Audit, Create a Box, Delete a Unit/Box, Seller Reports, Recent Comments, and Sign Out. Destination workflows and record-changing actions were outside this dashboard exploration.
- The account dropdown was closed initially. Clicking its caret opened `#Settings`. Account Selection, Change Username, and Change Password were actionable links targeting `/account_selection`, `/change_username`, and `/change_password`. Account Settings and Sign out were actionable list items with no destination link. The current staging label was **Sign out**, and the locator is `#Settings .SignOut_top`.
- A second caret click closed the menu. Escape and a click on the yard column headers each left it open in the sampled desktop session. The keyboard and outside-click dismissal requirements have yet to be confirmed. Sign out session behavior was outside this dashboard-only recheck.
- Clicking Account Settings left the browser on `/dashboard`. The settings dropdown was still visible, and no separate visible dialog was detected in that check.
- The two record areas scroll internally. No visible sorting or pagination controls were found in the record panels.

## Responsive layout

| Viewport | Observed layout |
| --- | --- |
| Desktop, 1440 × 900 | Both section headings, the sidebar, and all six yard and eight lot column headers fit on screen. No cell-level overflow was measured. |
| Tablet, 768 × 1024 | The sidebar remained visible. All columns remained displayed, and some headings wrapped. The lot scroll region’s content exceeded its client width by 30 CSS px, and 15 cells had a scroll width greater than their client width before screenshot redaction. Check horizontal alignment of the lot headers and totals with the scrollable rows at this width. |
| Mobile, 390 × 844 | The desktop sidebar was hidden on load and remained hidden immediately after clicking the hamburger in the resized browser. The yard section displayed Yard and # of Units. The lots section displayed LOT, # of Units, and Status. The account caret and NEW switch stayed visible. No cell-level overflow was measured in the displayed rows. |

The root document width matched the viewport at all three sizes. These are Chromium viewport checks. Physical devices and other browser engines remain unverified.

## Recommended test scenarios

- Check that the dashboard shell renders before separately waiting for loaded yard and lot records. Compare record counts with the responses captured in the same run.
- Verify the NEW → OLD → NEW switch, the checked state and label, the corresponding listing request, and the unchanged yard rows.
- Reconcile stable record fields and subtotals using normalized numbers. Use a verified empty-data fixture to check the final no-records state when one is available.
- Check account-menu opening, the five option labels and three direct link targets, and closing with the caret. Confirm the intended Escape and outside-click behavior before asserting either.
- Check the compact mobile column set and confirm whether the tablet lot scroll region keeps its headers, rows, and totals aligned.

## Database check

Direct database reconciliation is blocked because an authorized read-only staging connection and confirmed schema mapping were unavailable. With access, compare the same seller’s yard and lot identifiers, counts, display-relevant fields, and subtotals against the API and rendered dashboard. Resolve the appraised-unit calculation before using a database assertion for that column.

## Redacted evidence

- [Desktop dashboard](../screen_shots/seller-dashboard/dashboard-desktop-redacted-1797303527624.png)
- [Tablet dashboard](../screen_shots/seller-dashboard/dashboard-tablet-redacted-1797303527624.png)
- [Mobile dashboard](../screen_shots/seller-dashboard/dashboard-mobile-redacted-1797303527624.png)
- [Open account dropdown](../screen_shots/seller-dashboard/dashboard-account-menu-redacted-1797303527624.png)
- [Lots for Sale in OLD mode](../screen_shots/seller-dashboard/checkbox-settled-redacted-1797302355659.png)

Redaction replaces seller data and visual assets. Replacement text can change spacing, so the overflow measurements above were taken before masking.
