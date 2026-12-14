Act as a Junior QA Engineer.

Use Playwright MCP to thoroughly explore the entire landing page from top to bottom before creating any automation scripts.

Follow the existing instructions in `AGENTS.md`.

**Explore and validate the following:**

- **Texts** — Check all headings, descriptions, labels, spelling, readability, and displayed information.
- **Dropdowns** — Verify all available options, selection behavior, default values, and functionality.
- **Buttons** — Check visibility, clickability, functionality, and expected behavior.
- **Images and Logos** — Verify that all images and logos load correctly without broken images, distortion, or missing content.
- **Videos** — Verify video loading, playback, pause, resume, volume, fullscreen, and available video controls.
- **Links** — Verify internal and external links, correct destinations, navigation behavior, and broken links.
- **Navigation** — Explore all navigation tabs, menus, header, and footer elements.
- **Input Fields** — Verify input behavior, required-field validation, and feedback messages, if applicable.
- **UI Layout** — Check alignment, spacing, overlapping elements, clipped text, and missing components.
- **API Validation** — Monitor relevant API requests and responses when interacting with dynamic elements. Verify HTTP status codes, response data, and whether the displayed information matches the API response.
- **Browser Errors** — Check for JavaScript errors, failed network requests, and missing resources.

**Exploration requirements:**

- Explore every visible and interactive element on the landing page.
- Verify the actual behavior before defining expected results.
- Identify reliable Playwright locators for future automation.
- Identify potential timing issues that may cause inconsistent test results.
- Capture screenshots of identified issues.
- Distinguish confirmed defects from observations that require clarification.
- Do not modify the application source code.

**After exploration, provide a report containing:**

- Test case ID
- Feature or component
- Test steps
- Expected result
- Actual result
- API response, if applicable
- Recommended Playwright locator
- Status: Passed, Failed, or For Verification
- Identified bugs and observations

Do not create or modify automation scripts yet. Complete the entire exploration and wait for my approval before proceeding with automation.

All future automation scripts must be placed inside the root `tests/` folder, following `AGENTS.md`.

## Reviewed exploration results

December 14, 2026, SCA staging at `https://www-test.scrapcatapp.com/`. Playwright MCP rechecked the public homepage in Chromium at 1440, 768, and 390 px widths, with a 900 px height. The existing file contained an exploration brief. The observations below supply its requested results. This review extends the earlier exploration recorded in the conversation.

| ID | Component and steps | Expected result | Actual result and API evidence | Locator | Status |
| --- | --- | --- | --- | --- | --- |
| RE-01 | Open homepage and inspect text through the bottom of the document | Homepage loads with the marketplace introduction and sales heading | HTTP 200 at all three widths. Title was “Welcome to ScrapCATapp.com! - Homepage”. Introduction, metal names, login labels, and “SINCE 2017” were present. No obvious spelling problem was observed. | Page title and exact visible text | Passed |
| RE-02 | Inspect every visible homepage link and button | Public controls are visible and usable | Seven links and five buttons at 1440 and 768 px. Six links and five buttons at 390 px, where secondary signup is hidden. Four marketing buttons are nested in their corresponding links. | Role-based controls listed below | Passed |
| RE-03 | Click See How ScrapCATapp Works! | Open the animation page | `/what_is_sca`, HTTP 200 | `getByRole('button', { name: /See How.*ScrapCATapp Works/i })` | Passed |
| RE-04 | Click What is the ScrapCATapp Index? | Open the price-index information page | `/what_is_sca_price_index`, HTTP 200 | `getByRole('button', { name: /What is the ScrapCATapp Index/i })` | Passed |
| RE-05 | Click Learn more about ScrapCATapp.com | Open the company information page | `/learn_about_us`, HTTP 200 | `getByRole('button', { name: /Learn more about ScrapCATapp/i })` | Passed |
| RE-06 | Click main and secondary signup controls independently | Open signup | Both reached `/signup`, HTTP 200 | Main signup button by role/name and `getByRole('link', { name: 'Sign up here!', exact: true })` | Passed |
| RE-07 | Click recovery and contact links independently | Open their public pages | `/forgot_password` and `/contact-us`, HTTP 200 | Exact link names, filtered to visible elements | Passed |
| RE-08 | Inspect all visible images and logo at each width | Images load and maintain their proportions | Six visible images loaded at each size. Logo, four marketing icons, and Auctions Work artwork were present. Dimensions scaled proportionally. The 768 px screenshot was visually inspected. | `getByRole('img', { name: 'Auctions Work!', exact: true })`; logo by its observed image source | Passed |
| RE-09 | Observe quote loading and compare with the API | Three quotes populate and match the current API record | `GET /api/v4/pgm_logs/` returned HTTP 200 and JSON business status 200. The Today record contained pt 1304, pd 898, rh 7950. UI showed $1,304, $898, $7,950. Initial placeholders were visible before the response. | Exact metal label, then its adjacent `.metal-value` | Passed |
| RE-10 | Inspect sales total | Intentional sales mask remains displayed | `$**,***,***` displayed at each width, matching the user's confirmed requirement | `getByText('$**,***,***', { exact: true })` | Passed |
| RE-11 | Clear both login inputs and submit, then check each single-field omission | Exact required feedback below Password without sign-in request | “Username & Password Required!”, “Password Required!”, and “Username Required!” appeared below Password. Each observation recorded zero sign-in POSTs through feedback. | Username by role, Password by placeholder, `#logRes`, Log in by role | Passed |
| RE-12 | Inspect layout at 768 px | Document fits the viewport | Document width was 770 px against a 768 px viewport. Log in extended to x=770.24 px. Screenshot captured below. At 1440 and 390 px the measured document width matched the viewport. | Login button bounding rectangle and document scroll width | Failed |
| RE-13 | Follow the animation link and use the native media API | Video metadata loads and playback controls work | One video with native controls, duration about 140 seconds. Playback advanced, pause and resume worked, volume changed from 1 to 0.3, and mute worked. Fullscreen support was advertised by the browser. | `locator('video')` after animation navigation | Passed |
| RE-14 | Check fullscreen interaction and native control operation | Fullscreen can enter and exit and controls respond to pointer/keyboard | The session checked media API behavior and fullscreen capability. Actual fullscreen entry/exit and each native control interaction need a dedicated check. | Native video player | For Verification |
| RE-15 | Inspect video library after navigation | Page loads without a visible player, per user confirmation | `/learn_about_us_videos` loaded with zero video, iframe, embed, or object elements | Page URL and media-element inventory | Passed |
| RE-16 | Inspect dropdowns, menus, header/footer navigation, and external links across the entire homepage | Inventory matches visible controls | No select/combobox or embedded player was found. Visible navigation consists of the seven listed internal links and four marketing link/button pairs. No external anchor link was found. The animation asset loads from `www.scrapcatapp.com`. | `select,[role=combobox]`, `a[href]`, buttons and media inventory | Passed |
| RE-17 | Observe page errors and failed resources during exploration | Dynamic content and resources load without unexplained browser errors | No JavaScript page errors were captured in the three-width inventory. Some API requests were aborted when navigating to the next width. A later dedicated quote check returned complete JSON and matching values. Independently pending sales-request behavior remains unclassified because the sales mask is intentional. | Page-error, response and request-failure listeners | For Verification |

## Findings and timing notes

- **Responsive overflow at 768 px.** Open the public homepage with a 768 × 900 viewport. The login button extends beyond the viewport and increases document scroll width by 2 px. Expected document width is at most the viewport width. This is a measured layout issue with small visual impact. [Captured screenshot](landing-768-overflow-20261214.png).
- **Login accessibility observation.** The password field still has accessible name `UserPasswordname`. Username uses `Username`; Password is masked and has placeholder `Password`. The password name is already documented in login exploration.
- **Load readiness.** The homepage binds its login handler during jQuery readiness. This review waited for the handler before submitting. A visible button alone does not establish handler readiness. Quote placeholders also appear before API completion, so price assertions need auto-retrying checks and a response listener attached before navigation.
- **Navigation timing.** Wait for the final destination URL after clicking. A navigation response alone may arrive before the browser URL updates. Requests aborted by the explorer's own navigation must be distinguished from failures while remaining on the page.
- **Screenshot scope.** The attached image contains the public homepage with empty login fields. The layout screenshot supports the 768 px finding. The other viewport checks used DOM measurements and image-load inspection.

Physical-device behavior, touch profiles, other browser engines, authenticated flows, and end-to-end form submissions were not repeated in this Chromium review. The latest results above apply to the recorded sessions. Further automation changes await approval.
