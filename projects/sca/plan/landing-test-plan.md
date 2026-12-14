# SCA landing page test plan

- Environment: `https://www-test.scrapcatapp.com/`
- Basis: [latest landing exploration](../exploration/landing-exploration.md#reviewed-exploration-results)
- Status: QA approved this plan in the conversation. Scripts await separate execution approval.

## Scope and prerequisites

Cover public homepage content, all observed links and buttons, images, market data, required-field feedback, responsive layout, and linked video behavior. Each case starts in an isolated signed-out context. Load `SCA_BASE_URL` through dotenv and verify the authorized environment. Use the existing shared 60-second UI timeout standard and built-in Playwright fixtures.

The latest exploration used Chromium. Plan desktop coverage for Chromium, Chrome, Edge, Firefox, and WebKit through the selected `--project`. Use 1440 × 900 for desktop cases and separate viewport checks at 768 × 900 and 390 × 900. These viewport checks require no emulated touch or physical device. Scope mobile-only cases through project configuration when implementing them.

## Proposed cases

P1 covers primary content, navigation, data, and validation. P2 covers supporting checks and media. Readiness describes exploration evidence, not a new execution outcome.

| ID | Priority | Steps and data | Expected result | Readiness |
| --- | --- | --- | --- | --- |
| LP-01 | P1 | Open the homepage and inspect its introduction, labels, and sales heading through the bottom of the page. | Main document returns HTTP 200. Title is “Welcome to ScrapCATapp.com! - Homepage”. Observed introduction, metal names, sales heading, and SINCE 2017 text are readable and visible. | Observed |
| LP-02 | P2 | Inspect all six visible images, including logo and marketing icons. Repeat at the three widths. | Images load with positive natural dimensions and retain their proportions. No broken-image placeholder appears. | Observed |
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
| LP-15 | P1 | Measure document width and control bounds at 1440, 768, and 390 px. | Document fits the viewport and the login button remains within its horizontal bounds. | Known failure at 768 px, with a 2 px overflow |
| LP-16 | P2 | Inventory visible links and buttons at each width. Inspect the four marketing anchor/button pairs. | Seven links and five buttons at 1440 and 768 px. Six links and five buttons at 390 px, where secondary signup is hidden. Marketing pairs share the expected destination. | Observed |
| LP-17 | P2 | Reach the animation via LP-05. Load metadata, play, pause, resume, change volume, and mute through the media API. | One visible native video has controls and the observed MP4 source. Playback position advances, pause stops playback, resume restarts it, volume accepts 0.3, and mute is enabled. | Observed in Chromium |
| LP-18 | P2 | Open `/learn_about_us_videos` after the document finishes loading. | Page returns HTTP 200 with no visible video or embedded player, matching the confirmed requirement. | Observed |
| LP-19 | P2 | Capture page errors, relevant API responses, and request failures during navigation and dynamic loading. | No unexplained JavaScript error or required-resource failure occurs. Correlate failures with the triggering action and record evidence. | Follow-up needed for requests that remain pending while staying on the page |
| LP-20 | P2 | Exercise the native video controls and enter/exit fullscreen in an interactive browser session. | Verify each control and the fullscreen transition through observed state changes. | Further exploration required before scripting native-control locators and exact steps |

## Locators, timing, and evidence

- Use the explored role and accessible name for every navigation control. Scope responsive copies to visible elements. Target Username by its exact role/name and Password by its exact placeholder. Use `#logRes` for exact validation text and compare its bounding rectangle with Password after it is visible.
- Observe the verified login-handler readiness before clicking Log in. Inspect its existing binding without adding or replacing application handlers. Document this implementation dependency so changes to the application's initialization can be reviewed.
- Attach response observation before navigation or submission. Wait for both the main document response and final URL when following links. Compare quotes with the response generated by that page load, using the metal label and adjacent `.metal-value`. Values from exploration are examples and must not be hardcoded as current prices.
- Let auto-retrying assertions wait for quotes to replace loading placeholders. Preserve the approved 60-second UI limits. Record timeouts and dependency errors. An explorer-induced aborted request does not establish an application failure during a stationary page check.
- Preserve the LP-15 no-overflow expectation so the measured 768 px issue remains visible. Reference the [existing screenshot](../exploration/landing-768-overflow-20261214.png). Capture unexpected public UI states without credentials, tokens, or sensitive data.

## Boundaries and approval

The homepage currently exposes no dropdown, external anchor, or embedded player. Recheck this inventory if the page changes. The linked animation uses an external asset host, which is included in playback coverage. The password accessible-name issue belongs to login regression coverage.

Physical-device checks, touch gestures, authenticated flows, signup completion, recovery delivery, contact delivery, and subscription completion require their separate exploration or end-to-end plans. LP-20 remains pending native-control and fullscreen exploration. Report pending work separately from executed failures.

After approval, place the automation under root `tests/`, preserve LP-12's established identity, register the single `test:sca-landing` command directly in `package.json`, and present the scripts for separate execution approval. Use project-scoped, unique result/report directories and report actual passes, failures, skipped, and blocked cases. The existing on-disk scripts and configuration require review before any path migration.
