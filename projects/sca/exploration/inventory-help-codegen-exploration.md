# SCA Inventory Help Codegen Process Exploration

Explored the staging page `https://www-test.scrapcatapp.com/inventory-help` on December 16, 2026, using Playwright MCP in Chromium. The recorded reference is `tests/sca/inventory-help/inventory-help.spec.ts`. This report follows its action order and stops at the point where that script stops: clicking **Submit Message** opens a confirmation dialog. No final **Submit** click or message submission was made. A safe Cancel check and responsive inspection followed to understand the dialog and page.

## Process overview and recorded steps

The page is a public Inventory Help form for sending a request about an inventory issue. It has an issue selector, box and unit identifiers, contact details, notes, and a two-stage submission flow. The observed document title was `Talk to us! - Inventory Help`; `GET /inventory-help` returned HTTP 200.

| Order | Recorded action | Observed purpose and behavior |
| --- | --- | --- |
| 1 | Navigate to `/inventory-help` | Opened the form. No sign-in was requested. |
| 2 | Select `Delete a Single Unit` in `#issue` | Set the issue type. The list also offers 12 other active issue types and a disabled `Select Issue` placeholder. |
| 3–4 | Click and fill `#box-number` with `asdas` | Entered a five-character box reference. The UI rendered it uppercase as `ASDAS`; the underlying value remained `asdas`. The input has `maxlength=5`, but allowed letters. |
| 5–6 | Click and fill `#sic` with `1111` | Entered a unit SIC reference. The resulting input value was `111`, indicating that the input mask changed the recorded value. |
| 7–8 | Click and fill `#company` with `Test Company` | Entered optional company information. |
| 9–11 | Click and fill `#name` with `Test Name`, then press Tab | Entered optional name information. Tab moved focus to `#email`. |
| 12–13 | Fill `#email` with `Test@email.com`, then press Tab | Entered contact email. Tab moved focus to `#masknumber`. |
| 14 | Fill `#masknumber` with `(532) 423-42343` | The phone mask retained `(532) 423-4234`, dropping the last digit. |
| 15–16 | Shift-click `#notes`, then fill `Test Text` | Entered notes. The Shift modifier had no observed effect on the resulting field value. |
| 17 | Click **Submit Message** | Opened an `Inventory Help` confirmation dialog with **Cancel** and **Submit**. The URL stayed `/inventory-help`; no inventory-help API request appeared. |

After the recorded endpoint, clicking **Cancel** closed the dialog, preserved all entered values, and made no new network request. The final **Submit** action is outside the recorded script and was not exercised.

## Elements and locator findings

| Element | Reliable locator / structure | Observed detail |
| --- | --- | --- |
| Issue | `#issue` | Native select; includes `Delete a Single Unit`. |
| 5 Digit Box # | `#box-number` | Text input, `maxlength=5`. |
| Unit SIC # | `#sic` | Text input with observed masking. |
| Company | `#company` | Text input; described as optional. |
| Name | `#name` | Text input; described as optional. |
| Email Address | `#email` | `type=email`. |
| Contact Number | `#masknumber` | `type=tel` with observed ten-digit mask. |
| Notes | `#notes` | Textarea. |
| First action | `getByRole('button', { name: 'Submit Message' })` | Opens confirmation dialog. |
| Confirmation | `getByRole('dialog', { name: 'Inventory Help' })` | Contains `Cancel` and `Submit` buttons. |

The labels are visually adjacent text rather than programmatic input labels. The page accessibility snapshot showed the selector, inputs, and textarea without accessible names. The stable IDs are usable, but `getByLabel()` cannot be relied on for these fields as currently rendered. Required indicators appear beside Issue, Box #, Email Address, and Contact Number; none of those inputs had an HTML `required` attribute in this inspection. The DOM also contained no `<form>` element.

The related general-message link targets `/contact-us`; the Inventory Help Instruction link targets `/instructions/inventory-help-instructions`. Header links target FAQ, mailbox archive, inventory-process information, and worker resources. These destinations were inventoried but not opened because they are outside the recorded process.

## Validation, dialog, and UI observations

- The nonnumeric `asdas` box value reached the confirmation dialog without a visible validation message. The visible `5 Digit Box #` label describes a numeric identifier, so its intended accepted format needs confirmation. Final server validation is unverified.
- The SIC mask changed `1111` to `111`; the phone mask changed the recorded 11-digit entry to a formatted ten-digit value. This makes the recorded input data differ from the data present in the fields before confirmation.
- Clicking **Submit Message** displayed: “You are about to submit the following information. Please ensure the details are correct.” The dialog did not list the entered details, so they could not be checked *inside* the confirmation prompt.
- No visible field-level errors appeared before or after the first submission click. Browser `validity.valid` reported true for the populated fields, including the alphabetic box value.
- The desktop full-page layout showed all fields and contact details. At 390 × 844, the document width remained 390 CSS pixels, all form controls stayed within the viewport, and the visible logos loaded. The native issue select truncated its selected text visually in the narrow control; its stored value remained complete.
- The page included no `video`, `audio`, or `iframe` element. The header’s “Video Inventory Process” item was a link to another page, not embedded media in this workflow.

## Requests, resources, and console

| Request or resource | Observed result |
| --- | --- |
| `GET /inventory-help` | HTTP 200; form rendered. |
| Page CSS, JavaScript, logo, background, manifest, and `/holidays.txt` requests | All listed requests completed with HTTP 200 in this session. |
| Cloudflare RUM `POST /cdn-cgi/rum` | HTTP 204; analytics, unrelated to Inventory Help submission. |
| Inventory Help submission API | No request observed through the recorded last click or the Cancel check. Request endpoint, payload, response status, and UI/API data reconciliation remain unverified. |

All visible logo images returned loaded natural dimensions and appeared proportionate in desktop and mobile screenshots. Their `alt` values were empty. The prominent logo link therefore appeared unnamed in the accessibility snapshot. The desktop page also loaded three logo assets that were hidden at that width; two alternate logos became visible on mobile. No broken image request was observed.

The console produced these messages:

1. On load, `TypeError: Cannot read properties of undefined (reading 'noWeekends')` from `helper.js:112` during holiday/business-day initialization. The Inventory Help form still rendered.
2. On opening confirmation, SweetAlert2 warned: `Unknown parameter "closeOnConfirm"`.
3. After clicking Cancel, `TypeError: Cannot read properties of undefined (reading 'status')` from `workerContactUs.js:219`. The dialog still closed and field values remained.

These are confirmed browser-console issues. Their wider effect on submission or other pages was not established.

## Recorded-process gaps and limits

- The codegen script ends with **Submit Message** and therefore never submits the request. It cannot establish success, failure, backend status, notification delivery, or persistence.
- The separate click before most fills and Shift-click before filling Notes did not produce a distinct observed state needed to enter the values. The two Tab presses did move focus to the next recorded fields.
- The recorded box value uses letters despite the “5 Digit Box #” label. Its acceptance by the final submission step is unknown.
- No final **Submit** action, alternate issue selection, empty-field validation, destination navigation, database check, or cross-browser comparison was performed. Those actions are outside this recorded-process exploration.

## Screenshot evidence

- [Confirmation dialog after the recorded final click](../screen_shots/inventory-help-exploration/submit-confirmation-20261216.png)
- [Desktop form after Cancel, showing retained values](../screen_shots/inventory-help-exploration/form-after-cancel-20261216.png)
- [Mobile form and loaded logos](../screen_shots/inventory-help-exploration/form-mobile-20261216.png)

Only exploration documentation and screenshots were created. No test case, test plan, automation script, or automated test execution was produced for this request.
