# SCA staging login exploration

Rechecked on December 15, 2026, using `login.md` as the reference at the start of exploration. Public scenarios ran in Playwright MCP using Chromium. Playwright MCP could not access the local `.env`, so the configured-account scenarios ran in local Playwright Chromium using `SCA_BASE_URL`, `SCA_USERNAME`, and `SCA_PASSWORD`. Account identifiers, credential values, tokens, and request bodies were excluded from this report.

## Scenarios

| ID | Scenario and steps | Expected | Actual UI and API | Locator | Status |
| --- | --- | --- | --- | --- | --- |
| LOGIN-EX-01 | Leave both fields empty and click Log in. | Combined required feedback below Password. | Exact **Username & Password Required!** appeared below Password. Stayed on `/`. Zero sign-in requests observed through feedback. | Log in button and `#logRes` | Passed |
| LOGIN-EX-02 | Enter the configured username, leave Password empty, and click Log in. | Password required before authentication. | Exact **Password Required!** appeared below Password. Stayed on `/`. Zero sign-in requests observed through feedback. | Username, Password, and `#logRes` | Passed |
| LOGIN-EX-03 | Leave Username empty, enter a synthetic password, and click Log in. | Username required before authentication. | Exact **Username Required!** appeared below Password. Stayed on `/`. Zero sign-in requests observed through feedback. | Password and `#logRes` | Passed |
| LOGIN-EX-04 | Type an unknown synthetic username and wrong password, then click Log in. | Reject the credentials and show unknown-user feedback. | One sign-in request returned HTTP 200 with `LoginStatus: 404` and `Incorrect User – This user does not exist.`. The **Incorrect User** dialog displayed **This user does not exist.**, a **Sign up here** link to `/signup`, and **OK**. OK dismissed the dialog. Stayed on `/`. | `getByRole('dialog', { name: 'Incorrect User', exact: true })`; scope OK and Sign up here to the dialog | Passed |
| LOGIN-EX-05 | Submit the configured username and a deliberately incorrect password. | Recognize the account, reject the password, and show retry guidance. | One sign-in request returned HTTP 200 with `LoginStatus: 402` and `Result: Incorrect Password`. The **Incorrect Password** dialog displayed **Please try again.** and **OK**. OK dismissed it and the page remained on `/`. | `getByRole('dialog', { name: 'Incorrect Password', exact: true })` and its OK button | Passed |
| LOGIN-EX-06 | Submit an unknown username with a populated password. | Reject the unknown account. | Same inputs and observed rejection as LOGIN-EX-04. | Incorrect User dialog | Covered by LOGIN-EX-04 |
| LOGIN-EX-07 | Enter three ASCII spaces in both inputs and click Log in. | Provide visible required-field guidance. | One sign-in request returned HTTP 422 with **The username field is required.** and **The password field is required.** The inline feedback node was empty and no dialog displayed the errors. Stayed on `/`. | `#logRes`, visible dialog, and sign-in response | Failed |
| LOGIN-EX-08 | Submit both configured credentials using Log in. | Authenticate and redirect to account selection. | One sign-in request returned HTTP 200 with `LoginStatus: 200`. The browser reached `/account_selection` and displayed **Seller Account**. | Log in button, URL, and exact visible Seller Account text | Passed |
| LOGIN-EX-09 | Press Enter in Password with empty fields, then repeat in a fresh session with valid credentials. | Enter applies the same validation and authenticates valid credentials. | Empty fields displayed **Username & Password Required!** below Password and sent zero sign-in requests. Valid credentials sent one sign-in request with HTTP 200 and reached `/account_selection` with **Seller Account** visible. The valid Enter response body was unavailable in that capture. | Password input, `#logRes`, and account-selection URL | Passed |
| LOGIN-EX-10 | Sign in, select Seller Account, open the account dropdown, click **Sign out**, and confirm **Sign Out**. Then revisit the Dashboard URL in the same context. | Terminate the session, return to the login page, and require authentication to reopen the Dashboard. | The confirmation displayed **Are you sure you want to log out?** with **Cancel** and **Sign Out**. Confirming sent `POST /api/web/signout` with HTTP 200. The browser returned to `/` and displayed Log in. A direct revisit to `/dashboard` returned HTTP 302 and redirected to `/`; the authenticated dashboard did not render. | `#User .ArrowSetting`, `#Settings .SignOut_top`, confirmation dialog’s exact **Sign Out** button, and Log in button | Passed |
| LOGIN-EX-11 | Open Forgot Username/Password?, Sign up here!, and Contact Us in separate fresh navigations. | Open each public entry page. | `/forgot_password`, `/signup`, and `/contact-us` each opened with HTTP 200. | Exact link names scoped to visible matches | Passed |

## Form, layout, and request findings

- Username and Password were editable and accepted sequential typing. The placeholders are **Username** and **Password**. Password has `type="password"` and an accessible label of `UserPasswordname`. The **Log in** button was visible, enabled, and functional with the form loaded. A disabled state during an in-flight request was not verified.
- Use `getByRole('textbox', { name: 'Username', exact: true })`, `getByPlaceholder('Password', { exact: true })`, `getByRole('button', { name: /Log in/ })`, and `#logRes`. Check feedback text and position together. The inline container can render while empty, so visibility alone is insufficient.
- Desktop controls aligned without measured overlap at 1440 px. At the requested 768 px viewport, the document measured 770 px wide and one form control extended beyond the viewport. All three controls fit without measured overlap at the narrow mobile viewport. The tablet offset is an observation pending the expected responsive behavior.
- The form can appear before the click handler is attached. The recheck waited for the handler before submission. Public observations covered request activity through the appearance of field feedback or the completed server response.
- Login uses `POST /api/web/signin` with `username` and `password` payload fields. HTTP 200 covered both accepted and rejected attempts, with business statuses 200, 402, and 404 observed. The HTTP 422 whitespace response contained usable server guidance that the form did not display.
- In a separate logout check, **Cancel** closed the confirmation, left the authenticated Dashboard visible, and sent zero sign-out requests through dismissal.

## Redacted evidence

- [Password required below the input](../screen_shots/login-exploration/required-password-1797318146236.png)
- [Recognized-user password rejection](../screen_shots/login-exploration/wrong-password-1797318146236.png)
- [Whitespace submission after the server rejected it](../screen_shots/login-exploration/whitespace-response-1797318146236.png)
- [Login page after confirmed sign-out](../screen_shots/login-exploration/signed-out-login-1797318232515.png)

## SCA-LOGIN-08 focused Playwright MCP recheck

At 1440 × 900 in Chromium, both inputs held exactly three ASCII spaces immediately before submission. Each value had a length of three and a trimmed length of zero. Playwright reproduced the same result using both programmatic fill and sequential typing.

| Input | Sign-in network result | Rendered result |
| --- | --- | --- |
| Both fields empty | Zero sign-in requests through feedback | Exact “Username & Password Required!” appeared below Password. |
| Three spaces in both fields, filled | One `POST /api/web/signin` carrying three spaces in each field. HTTP 422. | The feedback container below Password remained blank. No visible web or native popup appeared. The browser stayed at `/`. |
| Three spaces in both fields, typed | One `POST /api/web/signin` carrying three spaces in each field. HTTP 422. | Same blank feedback, no popup, and signed-out route. |

The HTTP 422 response contained `username: ["The username field is required."]` and `password: ["The password field is required."]`. The frontend submitted whitespace as populated input, and its visible feedback did not reflect the server’s rejection. The empty-field control and the two input methods distinguish the application defect from an automation input issue. The approved case still expects visible required-field guidance.

### Recurring whitespace failure

The Chromium recheck used Playwright MCP with the same desktop viewport for both inputs. The empty-field control held zero characters in each input and sent zero sign-in POSTs. The whitespace case held exactly three ASCII spaces in each input immediately before submission. Both values had length three and trimmed length zero. The browser sent one `POST /api/web/signin` with those exact spaces and stayed on `/` after HTTP 422. Neither case showed a popup.

Sanitized request and response for the whitespace case:

```json
{"username":"   ","password":"   "}
```

```json
{
  "username": ["The username field is required."],
  "password": ["The password field is required."]
}
```

The feedback node was below Password in both cases. With empty inputs, it rendered `<div id="logRes" class="col-12 p-0 m-0">Username &amp; Password Required!</div>`. With whitespace inputs, it remained `<div id="logRes" class="col-12 p-0 m-0"></div>`.

**Application defect.** The browser’s served `/js/SignIn.js` checks for a literal empty string without trimming the input first. The response handler parses the HTTP 422 body as JSON, then uses business-status branches that do not consume the `username` or `password` error arrays. Parsing succeeds, and the form displays neither inline validation nor a popup.

**Automation review.** The empty-input control verified that `#logRes` locates the expected feedback in the correct position. The whitespace test retains its expected combined message, API checks, and shared timeout.

- [Empty fields with visible feedback](../screen_shots/login-whitespace-recheck/empty-1797321760933.png)
- [Whitespace fields with blank feedback](../screen_shots/login-whitespace-recheck/spaces-1797321760933.png)

## SCA-LOGIN-13, -15, and -17 sign-in response recheck

Playwright MCP verified the unknown-user response. Its runtime could not access the workspace’s `.env`. The configured username checks used local Playwright Chromium. The response evidence records HTTP metadata, business status, and public response field types, with private fields and raw payloads omitted.

| Scenario | Endpoint and HTTP result | Verified JSON structure | UI and request count |
| --- | --- | --- | --- |
| Valid credentials, click | `POST /api/web/signin`, HTTP 200, `application/json` | Top-level numeric `LoginStatus: 200` plus 10 additional fields omitted from evidence. | One sign-in POST. `/account_selection` showed “My Accounts” and “Seller Account”. |
| Valid credentials, Enter | Same endpoint, method, HTTP status, and media type | Same success structure and numeric `LoginStatus: 200`. | One sign-in POST and the same account-selection destination. |
| Unknown username | Same endpoint, method, HTTP status, and media type | Top-level numeric `LoginStatus: 404` and string `Result` for the unknown-user rejection. | The public form stayed signed out and displayed the Incorrect User dialog. |
| Correct username, incorrect password | Same endpoint, method, HTTP status, and media type | Top-level numeric `LoginStatus: 402` and string `Result` of “Incorrect Password”. | One sign-in POST. The public form stayed signed out and displayed the Incorrect Password dialog. |

Two ordinary click attempts and one Enter attempt reached account selection, but Chromium could no longer supply the successful response body. This happened even when the body read was started in the response event handler. The previous `authResult()` caught the read error and returned an undefined status, masking the cause of the failed assertion. A pass-through capture read the actual upstream response before forwarding it unchanged. That capture confirmed `LoginStatus: 200`, with one sign-in POST and the normal redirect for both click and Enter. The evidence identifies an automation capture issue in Chromium, not a missing success status in the API.

## SCA-LOGIN-15 sign-out response recheck

Playwright MCP verified the public staging login entry. The MCP runtime could not access the workspace’s `.env`, so the authenticated recheck used local Playwright Chromium with the configured account. The earlier response analysis applies to this case because it calls the shared sign-in helper. The real `POST /api/web/signin` returned HTTP 200 and a JSON object containing numeric `LoginStatus: 200`. It was the only sign-in POST. The browser reached `/account_selection` and displayed **My Accounts** and **Seller Account**. Selecting Seller Account opened the authenticated Dashboard.

| Action | Observed result |
| --- | --- |
| Open the account dropdown and choose **Sign out** | The **Signing Out** dialog displayed **Are you sure you want to log out?** with **Cancel** and **Sign Out**. |
| Click **Cancel** | The dialog closed, the browser stayed at `/dashboard` with the dashboard visible, and zero sign-out POSTs were issued through dismissal. |
| Reopen the dialog and click **Sign Out** | Exactly one `POST /api/web/signout` returned HTTP 200 and `application/json` with numeric `status: 200` and `message: "Logged Out"`. The browser reached `/` and displayed the login form. |
| Revisit `/dashboard` in the same context | The Dashboard document returned HTTP 302 and redirected to `/`. The login form was visible and the authenticated dashboard did not render. |

The response JSON was read from the upstream network response before the test forwarded it to Chromium. The response and redirect were produced by staging. Only public response status and message fields were retained.

[Sign-out confirmation screenshot](../screen_shots/login-signout-response/sign-out-confirmation-1797321072317.png)
