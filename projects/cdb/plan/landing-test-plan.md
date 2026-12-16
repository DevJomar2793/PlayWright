# CDB landing page test plan

- Environment: `CDB_BASE_URL` (`https://cdb.dev.ckt.ph/` during exploration)
- Basis: [December 16 Playwright MCP exploration](../exploration/landing-exploration.md)
- Status: QA Engineer approved this plan in the conversation on December 16, 2026. Script review and execution approval remain separate workflow steps.

## Scope and prerequisites

Cover the public landing page, illustrative preview, images and logos, section navigation, Log in entry links, keyboard skip link, responsive layout, and browser diagnostics. Start each scenario in a fresh signed-out context. Use `dotenv` and `CDB_BASE_URL`; no credentials are required for landing checks. Keep the landing feature separate from any future login test. Plan desktop browser coverage through the existing Playwright projects, with viewport checks at 1440 × 900, 768 × 900, and 390 × 844. The exploration evidence currently comes from Chromium only.

## Cases

### CDB-LP-01

**Priority:** P1

**Test steps and data:** Open the root page and inspect its title, hero, feature sections, process summary, final CTA, and footer.

**Expected result:** Root document returns HTTP 200; title is `SCA Contact Database`; observed headings and supporting text are readable.

**Readiness:** Observed

### CDB-LP-02

**Priority:** P1

**Test steps and data:** Click header Home, The workspace, and How it works, and hero See how it works from fresh page states.

**Expected result:** Hashes become `#page-top`, `#workspace`, and `#how-it-works` as appropriate, and each target is brought into view.

**Readiness:** Observed

### CDB-LP-03

**Priority:** P1

**Test steps and data:** Click header Log in, each Open your workspace CTA, and Find your flow independently.

**Expected result:** Each opens `/login`; the destination document returns HTTP 200 and shows the Log in entry page. Do not submit the login form in this feature.

**Readiness:** Observed

### CDB-LP-04

**Priority:** P1

**Test steps and data:** Click Attendees, Templates, and Campaigns in the example workspace tablist.

**Expected result:** Exactly one tab is selected and its matching panel is visible; the other panels are hidden. Illustrative panel content matches the selected tab.

**Readiness:** Observed

### CDB-LP-05

**Priority:** P2

**Test steps and data:** Focus Attendees and press ArrowRight.

**Expected result:** Focus, `aria-selected`, and the visible panel move to Templates.

**Readiness:** Observed

### CDB-LP-06

**Priority:** P2

**Test steps and data:** Scroll through the workspace and email illustration at a controlled viewport.

**Expected result:** The illustrative preview and story update without a page error or real send request. Assert only verified visible states; confirm detailed transition positions before scripting exact stage checks.

**Readiness:** Partial; transition thresholds need exploration

### CDB-LP-07

**Priority:** P1

**Test steps and data:** After scrolling through the page, check the two building images and three logo instances.

**Expected result:** Each image finishes loading with positive natural dimensions; required image responses return HTTP 200. Decorative cropping is allowed.

**Readiness:** Observed

### CDB-LP-08

**Priority:** P2

**Test steps and data:** Inventory media and form controls on the public landing page.

**Expected result:** No video or embedded player, form input, or dropdown is present in the observed design. The three preview tabs remain available.

**Readiness:** Observed; recheck if the design changes

### CDB-LP-09

**Priority:** P1

**Test steps and data:** Check 1440 × 900, 768 × 900, and 390 × 844 layouts, including header, hero links, tabs, feature cards, illustration, and footer.

**Expected result:** Document has no horizontal overflow and essential controls remain visible and usable. Record the narrow illustration crop for design review without failing it until intended behavior is confirmed.

**Readiness:** Widths observed; crop needs clarification

### CDB-LP-10

**Priority:** P2

**Test steps and data:** From the top, press Tab then Enter on Skip to content; activate footer Back to top.

**Expected result:** Skip link targets `#main`; footer link targets `#page-top`.

**Readiness:** Observed

### CDB-LP-11

**Priority:** P2

**Test steps and data:** Attach console, page-error, and response listeners before opening the page. Observe document, required assets, and any data requests.

**Expected result:** Document and required assets succeed; no unexplained uncaught error occurs. Record prefetch cancellations and preload warnings separately.

**Readiness:** Observed in Chromium

## Locators, timing, and boundaries

- Prefer named `banner`, `navigation`, `main`, `region`, `contentinfo`, links, tabs, and tabpanels. The preview tablist is named `Explore the example workspace`; assert `aria-selected` and panel visibility together because all panel text remains in the DOM.
- Attach response listeners before navigation. Wait for the final URL and visible destination after link clicks. For images, let lazy assets load after scrolling before checking `complete` and `naturalWidth`.
- Control the viewport and scroll position for illustration checks. The preview can change automatically during scrolling, so a click assertion should occur without concurrent scrolling. Use auto-retrying assertions and the shared 60-second UI timeout.
- The landing page contains illustrative data and no embedded video, form, or identified data API. Authentication, customer records, email sending, physical device gestures, and detailed animation thresholds require separate exploration.
- Report the narrow illustration crop and the image preload warning as observations until product expectations are confirmed. Do not convert these into failing assertions solely from the current session.

The approved cases are implemented in `tests/cdb/landing/landing.spec.ts`, with one `test:cdb-landing` npm command. Script review is recorded under `projects/cdb/results/`; execution still requires the separate approval specified in `AGENTS.md`.
