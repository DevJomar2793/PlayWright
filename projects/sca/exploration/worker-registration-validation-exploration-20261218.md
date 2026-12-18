# Add Worker registration validation exploration — 2026-12-18

## Scope and method

Explored the authenticated **Add Worker** form at `https://www-test.scrapcatapp.com/add_worker` in staging using Playwright MCP. This is worker registration under a seller account, not the public seller sign-up page. No Playwright test file was created or executed. All submissions used synthetic QA identities, `example.com` email addresses, and fictional 202-555-01xx mobile numbers. The normal Save action was used, so accepted cases created staging workers. At least 28 QA records were created; the exact total is uncertain because the last probe lost the authenticated session. Do not treat these as production accounts.

## Fields and required status

| Field | Initial state | Empty result | Required in observed Save path |
| --- | --- | --- | --- |
| Last Name | Empty | `Please fill in all worker details!` | Yes |
| First Name | Empty | Same | Yes |
| User Name | Prefilled `QA-Jomar-`; clearing restores that prefix | `Username Invalid!` for prefix alone | Yes, at least one character after prefix |
| E-mail Address | Empty | `Please fill in all worker details!` | Yes |
| Password | Empty, visible plain text | `Please fill in all worker details!` | Yes |
| Mobile Number | Empty, masked as `___ ___ ____` | `Please fill in all worker details!` | Yes |

All six are `type=text`, have no HTML `required` attribute or `maxlength`, and reported browser `validity.valid=true` before submission. No optional field was observed. Empty values were rejected in the browser; no `POST /api/v2/add-worker` was observed. The User Name prefix itself was rejected before an API call.

## Confirmed input behavior

| Area | Probe | Observed behavior |
| --- | --- | --- |
| E-mail format | `user@`, `user@example`, `a@@example.com`, spaces only | `ERROR!` / `Email Invalid!` / `Back`; no registration POST. |
| E-mail format | `not-an-email` | `ERROR!` / `Username & Email Invalid!` / `Back`; no registration POST. The combined message is misleading because the entered username had the usual prefix and a nonempty suffix. |
| E-mail format | Address containing `+` | Accepted; navigated to worker list with HTTP 200 registration POST. |
| E-mail uniqueness | Reused an email from a worker created during this exploration with a different username | HTTP 200, JSON `{"Message":403,"Result":"Email already exists"}`; UI `ERROR!` / `Email already exists!` / `Back`; stayed on form. |
| Username uniqueness | Reused a created username with a different email | HTTP 200, JSON `{"Message":404,"Result":"Username already exists"}`; UI `ERROR!` / `Username already exists!` / `Back`; stayed on form. |
| Username minimum | Prefilled prefix length 9 versus prefix plus one character length 10 | Length 9 showed `Username Invalid!` without POST. Length 10 was accepted with HTTP 200 and list navigation. The prefix is imposed by this seller's form, so a general username minimum outside this flow is unconfirmed. |
| Username maximum | Lengths 32, 64, 128, and 255 | All accepted with HTTP 200 and list navigation. No maximum was confirmed. The attempt to continue beyond 255 was interrupted when the authenticated browser returned to the public homepage. |
| Username characters | Suffixes with underscore, dot, `@`, space, hyphen, and accented `é` | Each was accepted through Playwright `fill`, HTTP 200, and list navigation. Earlier physical keypress exploration rejected a space, so typing and pasted/programmatic entry differ. |
| Mobile length | 9 digits | Input displayed `202 555 014_`; accepted with HTTP 200 and list navigation despite the remaining mask placeholder. This is a validation gap. |
| Mobile length | 10 digits | Input displayed `202 555 0147`; accepted with HTTP 200 and list navigation. |
| Mobile length | 11 digits | Input displayed only the first 10 digits, `120 255 5014`; accepted with HTTP 200. The last digit was silently discarded. |
| Mobile characters | Dashes | `202-555-0147` became `202 555 0147` and was accepted. |
| Mobile characters | Letter or `@` | Non-digit characters were removed; the remaining 9 digits and placeholder were accepted. |
| Whitespace only | Last Name, First Name, Password | Each was accepted with worker-list navigation. This is a validation gap. |
| Whitespace only | E-mail, User Name, Mobile Number | Rejected before POST. User Name reverted to the fixed prefix; mobile showed empty mask. |

The mobile mask means the accepted displayed format is `### ### ####`. It does **not** establish that ten digits are required. One-digit, eight-digit, international prefix, parentheses, and a maximum username length remain unconfirmed because the authenticated session ended during the final probes. Uppercase and leading/trailing-space email results are also unconfirmed.

## API and displayed feedback

The browser sent `POST https://scaapi-docker-staging-rpnlb.scrapcatapp.com/api/v2/add-worker`. The observed JSON request keys were `seller_id`, `last_name`, `first_name`, `username`, `email`, `mobile_number`, and `password`. Values and credentials are omitted from this report. No registration POST was observed for the local empty and malformed-input errors. A successful worker creation returned **HTTP 200** with exact JSON `{"Message":202,"Result":"Success"}`. The page navigated to `/edit_worker`, and the newly registered worker appeared once in the list. There was no visible success toast or dialog to compare word for word.

Both duplicate checks returned **HTTP 200** despite carrying business error numbers in `Message`. The API `Result` and UI dialog agreed in meaning; the UI added an exclamation mark. Therefore `403` and `404` above are **JSON values, not HTTP status codes**. The UI stayed on `/add_worker` for both errors. The duplicate result bodies were captured before leaving the page. Later accepted-case response bodies could not always be read because navigation released the browser's response body, but their POST status and worker-list navigation were observed.

## Issues and reproduction

1. **Whitespace-only worker attributes are accepted.** Fill all fields with otherwise valid QA data, set Last Name, First Name, or Password to three spaces, then Save. Expected: reject a blank effective value. Actual: HTTP 200 and navigation to the worker list. Each field was probed separately.
2. **Incomplete mobile numbers are accepted.** Enter nine digits in Mobile Number with all other fields valid and Save. Expected: reject while the mask still has a placeholder if the intended rule is ten digits. Actual: `202 555 014_` was accepted with HTTP 200. The product's intended minimum has not been supplied; the observable inconsistency is acceptance of an incomplete mask.
3. **User Name accepts characters that keypress entry blocks.** Paste/fill a username suffix containing a space; Save accepts it. Physical keypress exploration had blocked the space. The same path accepted `@`, `.`, `_`, and `é`; allowed-character requirements were not provided, so only the inconsistency is established.
4. **Misleading combined validation message.** Enter `not-an-email` with an otherwise valid-looking unique username. Actual: `Username & Email Invalid!`, though other malformed addresses produce `Email Invalid!`.
5. **Plain-text password field.** The Password input is `type=text`, so characters are visible while entered. This was observed; expected masking should be confirmed by the product owner.

## Evidence and limitations

- [Empty fields dialog](../screen_shots/worker-validation-exploration-20261218/empty-fields-error.png)
- [Duplicate username dialog](../screen_shots/worker-validation-exploration-20261218/duplicate-username-error.png)
- [Duplicate email dialog](../screen_shots/worker-validation-exploration-20261218/duplicate-email-error.png)
- [Created worker in list](../screen_shots/worker-validation-exploration-20261218/success-worker-listed.png)

The screenshots are exploration captures, not Playwright Test Runner results. They show representative UI evidence; the detailed boundary and whitespace observations came from live Playwright MCP browser interactions and API response inspection, without separate screenshots for each probe. The browser was logged out during the final batch; the 256-character username and later probes in that batch were not assigned outcomes. No database query was performed. Image and media inventory for these worker pages is recorded in the [prior worker exploration](worker-codegen-process-exploration-20261218.md): the header logo and user icon loaded at desktop and 390 px mobile width; no video, audio, or iframe was present. Its 390 px screenshot also shows the clipped Mobile Number control.

Exploration is complete to the extent the active staging session allowed. Await QA Engineer approval before planning or scripting.
