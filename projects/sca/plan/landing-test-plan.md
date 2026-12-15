# SCA landing page test plan

- Environment: `https://www-test.scrapcatapp.com/`
- Basis: [December 15 landing exploration](../exploration/landing-exploration.md)
- Status: Revised after the latest exploration; this revision awaits QA approval before script changes. Existing automation and its execution approvals are unchanged.

## Scope and prerequisites

Cover public homepage content, all observed links and buttons, images, market data, required-field feedback, responsive layout, and linked media entry points. Each case starts in an isolated signed-out context. Load `SCA_BASE_URL` through dotenv and verify the authorized environment. Use the existing shared 60-second UI timeout standard and built-in Playwright fixtures. Use synthetic inputs for missing-field checks; no account credentials are needed for those cases.

The latest exploration used Chromium. Plan desktop coverage for Chromium, Chrome, Edge, Firefox, and WebKit through the selected `--project`. Use 1440 × 900 for desktop cases and separate viewport checks at 768 × 900 and 390 × 900. These viewport checks require no emulated touch or physical device. Scope mobile-only cases through project configuration when implementing them.

## Proposed cases

P1 covers primary content, navigation, data, and validation. P2 covers supporting checks and media. Readiness describes exploration evidence, not a new execution outcome.

| ID | Priority | Steps and data | Expected result | Readiness |
| --- | --- | --- | --- | --- |
| LP-01 | P1 | Open the homepage and inspect its introduction, labels, and sales heading through the bottom of the page. | Main document returns HTTP 200. Title is “Welcome to ScrapCATapp.com! - Homepage”. Observed introduction, metal names, sales heading, and SINCE 2017 text are readable and visible. | Observed |
| LP-02 | P2 | Inspect all six visible homepage images, including the logo, four card icons, and Auctions Work artwork. Repeat at the three widths. | Each image loads with positive natural dimensions. Card icons and artwork retain their intrinsic proportions. Record the logo's rendered proportions separately; the observed 1.04 horizontal CSS scale needs a branding decision before an aspect-ratio pass/fail rule is added. | Image loading observed; logo treatment needs clarification |
| LP-03 | P1 | Register the quote response listener before opening the homepage. Read the Today record and compare all three displayed prices. | GET `/api/v4/pgm_logs/` returns HTTP 200 and JSON status 200. Platinum matches `pt`, Palladium matches `pd`, and Rhodium matches `rh` in the Today record, allowing currency formatting. | Observed |
| LP-04 | P1 | Inspect the sales section after loading. | Exact `$**,***,***` mask is visible, as confirmed by the user. | Observed |
| LP-05 | P1 | Click See How ScrapCATapp Works! | Final path is `/what_is_sca` and the document response is HTTP 200. | Observed |
| LP-06 | P1 | Click What is the ScrapCATapp Index? | Final path is `/what_is_sca_price_index` and the document response is HTTP 200. | Observed |
| LP-07 | P1 | Click Learn more about ScrapCATapp.com | Final path is `/learn_about_us` and the document response is HTTP 200. | Observed |
| LP-08 | P1 | Click Sign-Up for a New Account. | Final path is `/signup` and the document response is HTTP 200. | Observed |
| LP-09 | P2 | At desktop width, click Sign up here! | Final path is `/signup` and the document response is HTTP 200. | Observed |
| LP-10 | P1 | Click the visible Forgot Username/Password? link. | Final path is `/forgot_password` and the document response is HTTP 200. | Observed |
| LP-11 | P2 | Click the visible Contact Us link. | Final path is `/contact-us` and the document response is HTTP 200. | Observed |
| LP-12 | P1 | Explicitly clear Username and Password, confirm both values are empty, then click Log in. | Exact “Username & Password Required!” appears below Password. No sign-in POST is observed from submission through visible validation. The page stays at `/` with the login form available. | Observed |
| LP-13 | P1 | Enter synthetic username `qa.invalid@example.invalid`, leave Password empty, and submit. | Exact “Password Required!” appears below Password. No sign-in POST through visible validation. The page stays at `/`. | Observed |
| LP-14 | P1 | Leave Username empty, enter synthetic password `invalid-qa-password`, and submit. | Exact “Username Required!” appears below Password. No sign-in POST through visible validation. The page stays at `/`. | Observed |
| LP-15 | P1 | Measure document width and control bounds at 1440, 768, and 390 px. Check for overlap and clipped controls. | Document fits the viewport and the login button remains within its horizontal bounds. | Known failure at 768 px: root width 770 px and Log in right edge about 770.25 px |
| LP-16 | P2 | Inventory visible links and buttons at each width. Inspect the four marketing anchor/button pairs. | Seven links and five buttons at 1440 and 768 px. Six links and five buttons at 390 px, where secondary signup is hidden. Marketing pairs share the expected destination. | Observed |
| LP-17 | P2 | Reach the animation via LP-05. Wait for metadata and operate the native play, pause, resume, seek, mute, and unmute controls; inspect volume through the media API. | One visible video has native controls, a 140-second duration, and no media error. Pointer actions advance, pause, resume, and seek playback and toggle mute. Volume accepts 0.3. The external MP4 supports HTTP 206 range responses. | Observed in Chromium; native-control interaction needs browser-specific review before scripting |
| LP-18 | P2 | From the company page, click the visible “Learn About Us! ScrapCATapp Videos” link. | Final path is `/learn_about_us_videos`, document returns HTTP 200, and the page has no video, iframe, embed, or object player. | Observed |
| LP-19 | P2 | Observe the homepage while stationary and capture page errors, console warnings, relevant API responses, and failed requests. Separately record requests canceled by navigation. | The quote request completes successfully and no unexplained uncaught JavaScript error or failed request occurs while stationary. Record the sales request outcome without asserting sales data behind the intentional mask. | Quote response and stationary diagnostics observed; sales endpoint status remains For Verification |
| LP-20 | P2 | Reach the animation and use its native fullscreen control to enter and then exit fullscreen. Inspect `document.fullscreenElement` after each action. | The video becomes the fullscreen element, then fullscreen clears after activating the same native control. | Observed in Chromium; native-control interaction needs browser-specific review before scripting |
| LP-21 | P2 | Open the animation and video-library pages and monitor `/images/isri/AW-Logo-2-High-Res.png.png`; inspect the corresponding image's natural size. | Linked-page image requests resolve successfully and any displayed image has positive natural dimensions. Preserve a failing result while the observed HTTP 404 and zero-size animation image persist. | Known linked-page failure; [screenshot](../screen_shots/landing-exploration/linked-page-image-404-1797323544386.jpg) |
| LP-22 | P2 | Inspect the remaining native volume-slider and overflow-menu options in an interactive browser, and retest Escape after entering fullscreen. | Define detailed control and Escape expectations only after supported headed-browser behavior is confirmed. | For Verification; do not script as a pass/fail case yet |

## Locators, timing, and evidence

- Use the explored role and accessible name for every navigation control. Scope responsive copies to visible elements. Target Username by its exact role/name and Password by its exact placeholder. Use `#logRes` for exact validation text and compare its bounding rectangle with Password after it is visible.
- Observe login-handler readiness before clicking Log in. Inspect its existing binding without adding or replacing application handlers. Document this implementation dependency so changes to the application's initialization can be reviewed.
- Attach response observation before navigation or submission. Wait for both the main document response and final URL when following links. Compare quotes with the response generated by that page load, using the metal label and adjacent `.metal-value`. Values from exploration are examples and must not be hardcoded as current prices.
- Let auto-retrying assertions wait for quotes to replace loading placeholders. Preserve the approved 60-second UI limits. Record timeouts and dependency errors. An explorer-induced aborted request does not establish an application failure during a stationary page check.
- Preserve the LP-15 no-overflow expectation so the measured 768 px issue remains visible. Reference the [latest screenshot](../screen_shots/landing-exploration/landing-768-1797323288424.png). Capture unexpected public UI states without credentials, tokens, or sensitive data.

## Boundaries and approval

The homepage currently exposes no visible dropdown, menu, external anchor, semantic header/footer/navigation landmark, or embedded player. Recheck this inventory if the page changes. The linked animation uses an external asset host, which is included in playback coverage. The known password accessible-name issue belongs to login regression coverage. The logo's 1.04 horizontal scaling, hidden secondary signup at 390 px, and headless Escape result require clarification before they become failure criteria. The primary signup remains visible at 390 px.

Physical-device checks, touch gestures, authenticated flows, signup completion, recovery delivery, and contact delivery require separate exploration or end-to-end plans. LP-22 remains pending detailed native-control exploration. The December 15 evidence was gathered in Chromium with resized viewports, so results for Chrome, Edge, Firefox, and WebKit remain unverified until execution. Report pending work separately from executed failures.

After this revision is approved, review the existing `tests/sca/landing/landing.spec.ts` against these cases, preserve established case IDs and coverage, and update only the approved automation. Keep the single `test:sca-landing` command scoped to that script. Present any revised script for the separate execution approval required by `AGENTS.md`. Use project-scoped, unique result/report directories and report actual passes, failures, skipped, and blocked cases.
