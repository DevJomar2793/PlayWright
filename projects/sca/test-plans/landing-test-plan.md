# SCA landing page test plan

- Environment: authorized SCA staging homepage, `https://www-test.scrapcatapp.com/`
- Basis: [Playwright MCP exploration](../exploration/landing-exploration.md)
- Status: QA approved the plan in this conversation. Script execution awaits separate review approval.

## Scope and setup

Cover the public homepage, market data, every visible action, the linked video, and the public destination workflows below. Use Chromium at 1440 × 900, 768 × 900, and 390 × 844 where specified. Extend the smoke checks to all five configured desktop browsers and use separate touch-enabled contexts for Pixel 7 and iPhone 13 emulation. Each scenario starts signed out in a fresh context. Use `SCA_BASE_URL` for application navigation and the observed video host for playback. A missing or unauthorized application URL blocks execution. No credentials or database access are needed for the ready cases.

## Proposed cases

P1 covers core page behavior. P2 covers supporting navigation and layout checks.

| ID | Priority | Steps and data | Expected result |
| --- | --- | --- | --- |
| LANDING-01 | P1 | Open the homepage at 1440 × 900 | Main document returns HTTP 200. Homepage title, marketplace introduction, four marketing controls, three metal names, sales heading, and login controls are visible. The sales section shows the expected `$**,***,***` mask and the “Auctions Work!” image loads. |
| LANDING-02 | P1 | Open the homepage at 390 × 844 | Main document returns HTTP 200. Main signup button, username and password fields, login button, recovery link, contact link, and masked sales total are visible. Document scroll width does not exceed viewport width. |
| LANDING-03 | P1 | Open at 1440 × 900 with the quote response listener attached before navigation | The observed `GET /api/v4/pgm_logs/` returns HTTP 200. Each of Platinum, Palladium, and Rhodium displays a dollar amount after loading. Allow changing values and an optional initial placeholder. |
| LANDING-04 | P1 | Click “See How ScrapCATapp Works!” | Same-tab navigation to `/what_is_sca` returns HTTP 200. |
| LANDING-05 | P1 | Click “What is the ScrapCATapp Index?” | Same-tab navigation to `/what_is_sca_price_index` returns HTTP 200. |
| LANDING-06 | P2 | Click “Learn more about ScrapCATapp.com” | Same-tab navigation to `/learn_about_us` returns HTTP 200. |
| LANDING-07 | P1 | Click “Sign-Up for a New Account” | Same-tab navigation to `/signup` returns HTTP 200. |
| LANDING-08 | P2 | On desktop, click “Sign up here!” | Same-tab navigation to `/signup` returns HTTP 200. |
| LANDING-09 | P2 | Click the visible “Forgot Username/Password?” link | Same-tab navigation to `/forgot_password` returns HTTP 200. |
| LANDING-10 | P2 | Click the visible “Contact Us” link | Same-tab navigation to `/contact-us` returns HTTP 200. |
| LANDING-11 | P1 | Inspect visible anchors and buttons at 1440, 768, and 390 px. Verify the destination of the anchor wrapping each of the four marketing buttons. | All seven homepage anchors and five buttons are present at 1440 and 768 px. At 390 px the secondary signup link is hidden and the remaining six anchors and all five buttons are present. Each marketing anchor and its button represent the same destination from cases 04–07. |
| LANDING-12 | P1 | Click Log in with both fields empty | “Username & Password Required!” is visible, the browser stays on the homepage, and no sign-in POST is observed through completion of inline validation. Use the expected behavior from the separate login exploration. |
| LANDING-13 | P1 | Follow “See How ScrapCATapp Works!” and inspect the native player. Start playback and then pause. | One visible `video` element has native controls and loads metadata for the observed MP4. The playback position advances from its initial value and the player reports paused after pause. Use the media API for the playback state check. |
| LANDING-14 | P2 | Independently follow “Learn About Us! ScrapCATapp Videos” from `/what_is_sca` and `/learn_about_us` | Both links open `/learn_about_us_videos` with HTTP 200. After the destination loads, no video player is visible. |
| LANDING-15 | P1 | Repeat the homepage and animation smoke check in Chromium, Chrome, Edge, Firefox, and WebKit | Each browser receives HTTP 200 for the homepage, displays Log in, follows the animation control to `/what_is_sca` with HTTP 200, and advances the video playback position. |
| LANDING-16 | P1 | In Pixel 7 with Chromium and iPhone 13 with WebKit, tap each of the six visible homepage navigation controls from a fresh page | The animation, index, learn-about, main signup, recovery, and contact controls reach their expected paths. Wait for the final URL before recording each outcome. |
| LANDING-17 | P1 | In both touch profiles, tap Username, leave both fields blank, and tap Log in | Username receives focus. The empty-field message appears, and the browser remains on the homepage. Confirm the touch interaction through the observed event rather than relying on a reported touch-point count. |
| LANDING-18 | P2 | In Pixel 7 emulation, perform an upward touch swipe on an unoccupied part of the homepage | The document scroll position increases. |
| LANDING-19 | P1 | On desktop Chromium, use Tab to reach the first marketing link, its button, and the recovery link in separate checks. Press Enter on the links and Space on the button. | Both marketing activations reach `/what_is_sca`, and recovery reaches `/forgot_password`. |
| LANDING-20 | P2 | From the animation page, use “Back to ScrapCATapp.com”. From Learn More, follow Who/What/How, FAQ, and Traditional Transaction in separate checks. From the price index, open the mailbox archive. | Navigation reaches `/`, `/wwh_sca`, `/faq_sca`, `/sca_vs_trad`, and `/sca_mailbox_archive` respectively with HTTP 200. |
| LANDING-21 | P1 | From the main signup control, open signup and click Next with the Personal fields empty | The Personal step stays visible and the Business step stays hidden. Record visible feedback if present. |
| LANDING-22 | P2 | Open recovery and contact from the homepage and inspect their forms | Recovery shows its email field and submit control. Contact shows name, business, phone, email, and message fields plus Submit Message. Leave both forms unsubmitted for this check. |
| LANDING-23 | P1 | On a physical iPhone with Safari and a physical Android phone with Chrome, repeat the mobile taps, swipe, username focus, empty-login, and linked video checks | Each phone reaches the six expected paths, scrolls on swipe, focuses Username and opens the native keyboard, shows empty-field feedback, and plays and pauses the animation through its native controls. **Blocked until physical devices are available.** |

Use the observed role and text locators from the exploration. Run navigation cases at desktop width and check both the main document response and final path. For quotes, link each amount to its own metal label and use web-first assertions within the normal assertion timeout. Treat a missing quote response as a failed dependency check and record the available network evidence. Avoid fixed waits or fixed market prices.

## Separate end-to-end plans

The landing plan covers arrival at public destinations and the entry checks listed above. Signup completion, password recovery and delivery, contact submission and delivery, and price-index subscription belong in separate end-to-end plans. Authenticated login stays in the existing login plan.

## Approval and execution

After plan approval, add `projects/sca/tests/landing.spec.ts` and register `test:sca-landing` with `npm run sync:test-commands`. Confirm with non-executing discovery that only the landing spec is selected. Save the script review under `projects/sca/reviews/` and obtain separate approval before execution. Preserve the run-specific SCA results and HTML report, and record deferred cases separately from executed outcomes.

Use the same npm command with the five `--project` selections for LANDING-15. Keep the other desktop cases on Chromium and run the touch cases using the matching Chromium and WebKit device profiles. Record physical device model, OS, and browser version when LANDING-23 can be run manually.
