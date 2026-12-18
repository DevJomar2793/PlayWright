# SCA Worker Codegen Process Exploration

Explored the authenticated SCA staging site with Playwright MCP Chromium on December 18, 2026. The primary reference was `tests/sca/seller/worker/worker.spec.ts`; it was read but not changed. The recorded script starts from an already signed-in seller dashboard. This exploration used that session, followed the form-entry order with synthetic transient values, and stopped before the first **Save Worker Info** action because a save could create a worker. No automated test suite ran.

## Process overview and recorded sequence

The flow opens the current worker list, opens **Add Worker**, enters identifying and contact fields, then makes three save attempts. Codegen expects an **ERROR!** dialog after each of the first two attempts, changes the username and email between attempts, and stops after the third save click. Those save results were not reproduced in this read-only exploration. The current list already contains a worker with the final username recorded in Codegen, but that fact does not establish which prior action created it.

| Recorded order | Purpose and action | Live observation |
| --- | --- | --- |
| 1–2 | Click **Edit Workers** and verify the Dashboard link. | Navigated from `/dashboard` to `/edit_worker`. The Dashboard link remained visible. |
| 3–4 | Click **Add Worker** and verify the Dashboard link. | Navigated to `/add_worker`. The page showed **Add Worker Info**, **Clear**, **Save Worker Info**, and six inputs. |
| 5–10 | Click and fill Last Name, First Name, User Name, and E-mail Address in that order. | All four text fields accepted transient entries. User Name initially contained an account-based prefix. The exploration used the recorded non-secret name and username pattern, but substituted an `example.invalid` email so no real address was entered. |
| 11–12 | Press Tab from E-mail Address and fill Password. | The password field accepted a synthetic demonstration value. Its DOM `type` was `text`, and the entered characters were visible. The recorded password was not reused or copied to evidence. |
| 13–17 | Click Mobile Number without filling it; return to Last Name and First Name and change them. | Mobile Number stayed empty. Both name fields accepted the later edits. No validation message appeared during these interactions. |
| 18–19 | Click **Save Worker Info** and expect **ERROR!**. | Stopped before Save. Error dialog, request, and record-creation behavior are unverified. |
| 20–24 | Click **Back**, change User Name, save, and expect **ERROR!** again. | Not performed because the first Save boundary was not crossed. |
| 25–29 | Click **Back**, click E-mail Address twice, replace it, and click Save a third time. | Not performed. Final save result and any newly created worker remain unverified. |

After the recorded field-entry boundary, **Clear** was clicked to discard transient input. It emptied Last Name, First Name, E-mail Address, Password, and Mobile Number, but left the entered User Name unchanged. Navigating back to `/edit_worker` showed three worker rows, the same count seen before form entry; the synthetic exploration email was absent. This supports that the current exploration did not create a visible worker record.

## UI elements and locator findings

| Element | Observed locator | Detail |
| --- | --- | --- |
| Worker list navigation | `getByRole('link', { name: 'Edit Workers' })` | Targets `/edit_worker`. |
| Add action | `getByRole('button', { name: 'Add Worker' })` | Nested in a link to `/add_worker`. |
| List structure | Visible headings `#`, Last Name, First Name, User Name, Email, Mobile Number, Action | Three loaded rows were displayed. Each row exposed a mobile-number textbox and **Edit Account** link. Deactivation was visible but outside this recorded add flow. |
| Last Name | `getByRole('textbox', { name: 'Last Name' })` or `#LastNameW` | `type=text`, `tabindex=1`. |
| First Name | `getByRole('textbox', { name: 'First Name' })` or `#FirstNameW` | `type=text`, `tabindex=2`. |
| User Name | `getByRole('textbox', { name: 'User Name' })` or `#UserW` | `type=text`, `tabindex=3`; prefilled prefix. Its keypress handler rejects space characters. |
| E-mail Address | `getByRole('textbox', { name: 'E-mail Address' })` or `#EmailW` | `type=text`, `tabindex=4`; native email validation is not available from this input type. |
| Password | `getByRole('textbox', { name: 'Password' })` or `#PassW` | `type=text`, `tabindex=5`; entered value is visibly readable. |
| Mobile Number | `getByRole('textbox', { name: 'Mobile Number' })` or `#MobileW` | `type=text`, `tabindex=6`; keypress handler accepts digits. Its `name` attribute duplicates the E-mail field's `EmailW`. |
| Actions | `getByRole('button', { name: 'Save Worker Info' })`, `getByRole('button', { name: 'Clear' })` | Save was not activated. Clear retained the full entered username. |

The six fields had no HTML `required` attribute, no pattern or maximum length, and no enclosing `<form>` element in the inspected DOM. Their placeholders supplied the accessible textbox names. No field-level validation message appeared on entry or blur. Save-time and server-side rules remain unknown.

## Requests, media, and responsive resources

| Observation | Result |
| --- | --- |
| Worker listing | `GET /api/list_of_worker/…` returned HTTP 200 and the list displayed three rows. The MCP request inspector did not expose the response body, so field-by-field UI/API comparison was unavailable. |
| Supporting requests | `GET /api/v4/pgm_logs/` and `/holidays.txt` returned HTTP 200; Cloudflare RUM returned HTTP 204. |
| Form entry and Clear | No worker-save request appeared in the returned request list. Save API path, payload, response, and backend validation were not observed. |
| Console | No console error or warning was reported during this exploration. The listed non-static requests had no reported failure. |

The visible header logo and user icon loaded with valid natural dimensions and appeared proportionate at desktop 1440 × 900 and mobile-width 390 × 844. Both had empty `alt` text. No video, audio, or iframe was present on the inspected worker pages, so media playback checks were not applicable.

At 390 px, the document width was also 390 px, but the Add Worker inputs remained in a horizontal row. Mobile Number extended to x=438 px and was clipped beyond the right edge. At 1440 px, all six inputs fit within the viewport. The clipped control is shown in the cropped screenshot below; the username was blurred for that capture.

## Issues, redundant steps, and limits

1. **Password is displayed in plain text.** `#PassW` is `type=text`, and the synthetic demonstration entry was readable. This can expose a worker password to people viewing the screen or screenshots. The recorded script also embeds a password literal; it should not be reused in future automation.
2. **Clear leaves User Name populated.** After Clear, five fields were empty while `#UserW` retained the full transient value. The field had originally started with only its account prefix.
3. **Mobile Number is clipped at 390 px.** Its right edge was measured at 438 px while the viewport and document widths were 390 px. The document-width check alone missed this overflow.
4. **Duplicate input name.** Mobile Number and E-mail Address both use `name="EmailW"`. Submission mapping was not inspected, so a data effect is not claimed.
5. **Recorded Save outcomes are unverified and fixture-dependent.** The first two expected **ERROR!** dialogs, their messages, the third save outcome, and any duplicate-username/email rules need an authorized data-changing check. The final Codegen username is already present in the current list, so replaying the exact saved data is unsuitable.
6. **Redundant focus actions.** The separate clicks before fills and the duplicate E-mail click near the end have no observed business effect. The recorded Tab does express intended focus order, but exact focus after Tab was not captured in this session.

## Screenshot evidence

- [Visible synthetic password in text input](../screen_shots/worker-codegen-exploration-20261218/password-visible-demo.png)
- [Clear retained the transient username](../screen_shots/worker-codegen-exploration-20261218/clear-retains-username.png)
- [Mobile Add Worker form with clipped rightmost input](../screen_shots/worker-codegen-exploration-20261218/mobile-form-clipped.png)

All screenshot values were transient synthetic entries. The mobile capture blurs the username. No worker was saved, no Codegen file or application source was changed, and no plan, test script, or automated test execution was produced for this exploration request.
