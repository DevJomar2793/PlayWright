# CDB landing page exploration — 2026-12-18

Scope: unauthenticated read-only Playwright MCP exploration of https://cdb.dev.ckt.ph/. No Codegen reference, login submission, record change, automation script, or test-runner execution.

## Observed page and navigation

Title: **SCA Contact Database**. The page has a skip link, named site navigation, hero, illustrative workspace, feature cards, illustrated email journey, three-step workflow, final workspace CTA, and footer. Main heading: “Good connections. Great follow-ups.” Preview contacts and messages are explicitly illustrative.

Desktop navigation contains Home, The workspace, How it works, and Log in. At 390 × 844 only Home and Log in remain in the header. All six internal hash links have existing targets; actual scroll positioning and keyboard focus were not fully verified. Log in was clicked and reached `/login`, titled “Log in · SCA Contact Database”, with “Welcome back.” Workspace and Find your flow links have the same `login` destination, but were not individually clicked. Header/footer home links use an empty href; their activation remains unverified.

## Preview, controls and validation

The preview exposes Attendees 3, Templates, and Campaigns as tabs. Clicking Templates changes selection and reveals `preview-panel-templates`, hiding the other panels. Campaigns selection was observed; its corresponding visible-panel state needs another check. Hidden panels remain in the DOM: reading the first tabpanel alone gives misleading content. Scope future locators to the selected/visible panel. Templates includes “The first follow-up” and “Design once. Make every hello feel personal.” Campaigns contains sample Sent and Scheduled labels. These do not prove actual email delivery.

No input, textarea, or select exists on the landing page. “Find an attendee...” is illustrative text. Empty, invalid, duplicate and boundary form validation are therefore not applicable here; login validation is outside this exploration. No test data was needed.

## Images, media and layout

At 1440 × 900 document width was 1425; at 390 × 844 it was 375. Neither measurement indicated horizontal document overflow. Screenshots capture the page at both sizes; clipping across every animation state remains unverified.

Image inventory: two architectural background images and three SCA logo instances, plus inline SVG illustrations/icons (70 SVG elements at the sampled desktop state). Architecture images use `object-fit: cover`; logos use `contain`. Loaded desktop sources returned HTTP 200 and had nonzero intrinsic dimensions. All HTML image alt attributes were empty; brand links have accessible name “SCA Contact Database home”. Decorative intent needs design confirmation. One image in an inactive preview had `complete=false` despite nonzero natural width; this alone is insufficient to classify it as broken. Full image loading after activating every panel remains a planned check.

No video, audio, or iframe elements were present. Playback/seek/volume/fullscreen tests are not applicable. The email journey is an illustrative SVG/DOM animation with accessible image description and a status region initially saying “Team CKT is composing a personal follow-up email…”. Its complete scroll progression and reduced-motion behavior remain unverified.

## Network and console

Observed GET `/` returned 200; CSS, JavaScript, architectural images and logo requests also returned 200. Next.js login/landing prefetch GETs returned 200. No landing business API or write request was identified; prefetch responses are not proof of backend workspace functionality. Response-body capture was attempted, but yielded no usable body evidence. HTTP-to-body reconciliation remains unavailable.

Three reported errors refer to MCP response-body collection (`Network.getResponseBody`, navigated-away response), so they are capture/instrumentation issues rather than confirmed application defects. One browser warning reports a preloaded architectural image not used within a few seconds; suggested priority P3, performance investigation, not a confirmed functional failure.

## Evidence and limitations

- [Desktop screenshot](../screen_shots/landing-20261218/desktop.png)
- [Mobile screenshot](../screen_shots/landing-20261218/mobile.png)
- [Mobile accessibility snapshot](landing-mobile-snapshot-20261218.md)
- [Network capture](../results/landing-exploration-20261218/network.txt)

Exploration used one MCP browser with resized viewports, not real mobile devices or cross-browser certification. Keyboard navigation, focus, contrast, reduced motion, full animation progression, every CTA activation and resource failure recovery require further verification. No confirmed business requirements were supplied; observed text and behavior must be reviewed before becoming contractual expectations.
