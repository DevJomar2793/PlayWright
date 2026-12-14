# SCA landing page exploration

- Environment: https://www-test.scrapcatapp.com/
- Date: 2026-12-14 (Asia/Manila)
- Method: interactive Playwright MCP in Chromium, at desktop (1440 × 900) and narrow (390 × 844) viewports.
- Scope: public homepage, market data display, and navigation from the homepage. Login behavior is covered in [login exploration](login-exploration.md).

## Observed behavior

The homepage returned HTTP 200 at both sizes and showed the title “Welcome to ScrapCATapp.com! - Homepage”. The marketplace introduction, four marketing buttons, metal quotes, sales section, and login controls were present. The visible images loaded in both checks. The document did not overflow horizontally at either measured width.

The narrow layout retained the main signup button, username and password fields, recovery link, and contact link. The secondary “Sign up here!” link was visible on desktop and absent from the visible narrow layout.

Platinum, palladium, and rhodium initially displayed `*.**`. On desktop, all three populated with dollar amounts. The observed `GET /api/v4/pgm_logs/` returned HTTP 200. Prices vary, so exact amounts are unsuitable as fixed expectations.

## Navigation and locators

Each control below was clicked at desktop width in a separate tab. Every destination returned HTTP 200. Destination forms were left unsubmitted.

| Control | Destination | Playwright locator |
| --- | --- | --- |
| See How ScrapCATapp Works! | `/what_is_sca` | `getByRole('button', { name: /See How.*ScrapCATapp Works/i })` |
| What is the ScrapCATapp Index? | `/what_is_sca_price_index` | `getByRole('button', { name: /What is the ScrapCATapp Index/i })` |
| Learn more about ScrapCATapp.com | `/learn_about_us` | `getByRole('button', { name: /Learn more about ScrapCATapp/i })` |
| Sign-Up for a New Account | `/signup` | `getByRole('button', { name: /Sign-Up for a New Account/i })` |
| Forgot Username/Password? | `/forgot_password` | `getByRole('link', { name: 'Forgot Username/Password?', exact: true }).filter({ visible: true })` |
| Sign up here! | `/signup` | `getByRole('link', { name: 'Sign up here!', exact: true })` |
| Contact Us | `/contact-us` | `getByRole('link', { name: 'Contact Us', exact: true }).filter({ visible: true })` |

Locate the sales section by its heading, `getByRole('heading', { name: 'ScrapCATapp Marketplace Sales to Date' })`. Quote names are visible as text such as `getByText('PLATINUM', { exact: true })`.

## Complete control and video inventory

A follow-up Playwright MCP inspection at 1440, 768, and 390 px found seven visible anchors and five visible buttons at the two wider sizes. At 390 px there were six visible anchors and five visible buttons. The four marketing buttons are each wrapped in an anchor, so the two elements in each pair share a destination. The fifth button is Log in. Only the secondary signup link disappears at 390 px.

No video, audio, iframe, embed, or object elements were found on the homepage at those sizes. The “Auctions Work!” artwork is an image. The “See How ScrapCATapp Works!” control leads to `/what_is_sca`, where one visible native `video` player has controls and an MP4 source named “1 - What is ScrapCATapp.mp4” on `www.scrapcatapp.com`. Playback started from zero, the playback position advanced, and pause worked in Chromium using the native media API. Native control clicks, seeking, and fullscreen were not verified.

Both `/what_is_sca` and `/learn_about_us` offer a “Learn About Us! ScrapCATapp Videos” link to `/learn_about_us_videos`. That page returned HTTP 200 and had no video or embedded player in the inspected DOM after the load event. The user confirmed the absence of a video is expected.

## Findings

- **Sales total is intentionally masked.** The user confirmed that `$**,***,***` is the expected display. It appeared on desktop and at the narrow viewport. The browser issued `GET /api/v1/overall_sold_amount`, with no matching response during the 10-second observation window.
- **Each marketing action takes two Tab stops.** The four controls nest a focusable button inside a focusable link. Keyboard exploration confirmed that Tab stops once on each element, giving eight stops for four actions. The sampled actions still activated successfully. Screen-reader behavior remains unverified.

## Keyboard navigation

Playwright MCP followed the desktop Tab order in Chromium. The four marketing link/button pairs came first, followed by recovery, secondary signup, Username, Password, Contact Us, and Log in. Enter on the first marketing link and Space on its nested button both reached `/what_is_sca`. Enter on the recovery link reached `/forgot_password`. These are activation samples. Reverse navigation, focus indicator contrast, and screen-reader output were not checked.

## Desktop browsers and emulated touch

A local Playwright browser session supplemented MCP for the installed browser channels and touch profiles. Chromium 160, Chrome 159, Edge 159, Firefox 162, and Playwright WebKit 27.2 each loaded the homepage with HTTP 200, showed Log in, reached `/what_is_sca` through its homepage control with HTTP 200, and advanced the animation playback position. This was a smoke check of the landing and video path per browser.

Using Pixel 7 touch emulation in Chromium and iPhone 13 touch emulation in WebKit, taps reached the animation, price index, learn-about, main signup, recovery, and contact destinations. A tap on Username focused the input on both profiles. Tapping Log in with both fields blank showed “Username & Password Required!” on both, and a `touchstart` event was observed. A simulated upward touch swipe scrolled the page on the Pixel 7 profile. WebKit reported zero `navigator.maxTouchPoints` despite delivering the observed touch event. The completed navigation checks waited for the destination in fresh pages. They did not rely on a response arriving before the URL updated.

**Physical-device coverage is blocked.** No recognizable mobile device was attached over USB and no physical-device session was available. iOS Safari and Android Chrome on real hardware, the native keyboard, and real gestures remain unverified. Use physical iPhone and Android sessions to check taps, swipe scrolling, input focus and keyboard behavior, and video playback.

## Destination workflows

Playwright MCP observed the following after entering the public destinations. Form checks stopped before submitting external messages, sending recovery email, or creating an account.

| Destination | Observed workflow |
| --- | --- |
| Animation | Playback advanced and pause worked via the native media API. “Learn About Us! ScrapCATapp Videos” reached the video library with HTTP 200, and “Back to ScrapCATapp.com” returned home with HTTP 200. |
| Learn more | Followed the Who/What/How, FAQ, and traditional transaction comparison controls. All three opened their designated paths with HTTP 200. |
| Price index | The mailbox archive control opened `/sca_mailbox_archive` with HTTP 200. Subscription completion remains unverified. |
| Signup | Inspected the Personal, Business, Category, and Account steps. Clicking Next with the Personal fields empty left First Name visible and Business Name hidden. A visible error message was not captured by that check. Later steps and account creation remain unverified. |
| Recovery | The destination exposed an email field and submit control. Reset request, delivery, and completion remain unverified. |
| Contact | The destination exposed name, business, phone, email, and message fields plus Submit Message. Message submission and delivery remain unverified. |
| Video library | The page loaded without a video element or embedded player, as expected. |
