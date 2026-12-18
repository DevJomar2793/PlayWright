# CDB login exploration — 2026-12-18

Read-only Playwright MCP exploration of https://cdb.dev.ckt.ph/login. Title: Log in · SCA Contact Database. No credentials were entered, authentication request submitted, scripts generated or runner tests executed.

## Fields and controls

Email address: accessible textbox, name email, type email, required, placeholder you@example.com, maxlength 254. No declared minlength or pattern. The HTML limit is not proof of the server limit. Password: accessible textbox, name password, initially masked, required, placeholder Enter your password. No declared minimum, maximum or pattern; server password rules unverified. No optional fields were found.

Show password changes the password input type to text and the control to Hide password with pressed state. Hide password restores the original control. Checked with an empty password, so no secret appeared in evidence. Toggle is type button; Log in is type submit.

Page heading: Welcome back. Guidance: Use your workspace email and password to log in. Back to home and SCA Contact Database home both have href `/`; actual activation was not checked in this login exploration. No registration, forgot-password or remember-me control was present in the snapshot.

## Validation observed

- Empty submission focuses Email address. Both inputs expose native message: “Please fill out this field.”
- Email not-an-email exposes typeMismatch and exact browser message: “Please include an '@' in the email address. 'not-an-email' is missing an '@'.”
- Filling three spaces into email results in a zero-length value, missing validity and “Please fill out this field.”
- Native messages are browser/locale dependent; do not treat this wording as a cross-browser application contract.

These probes stopped at browser validation. Valid-format email with empty password, email 253/254/255 boundaries, surrounding whitespace, password whitespace, keyboard submission, invalid-credential feedback, success feedback, lockout, session persistence and authenticated redirects remain unverified. No successful or unsuccessful authentication API contract can be claimed from these checks.

## Resources, layout and accessibility

Screenshots captured 390×844 and 1440×900. At mobile width the measured document width was 375 versus innerWidth 390, with no horizontal overflow. One HTML image was loaded with nonzero intrinsic dimensions, empty alt and object-fit contain. Its enclosing brand link provides the accessible name. Decorative intent and exhaustive clipping/contrast checks require review. No video, audio or iframe was present; media controls are not applicable. Fields and buttons have accessible names; full keyboard order and focus styling remain unverified.

## Evidence and limitations

- [Mobile screenshot](../screen_shots/login-20261218/mobile.png)
- [Desktop screenshot](../screen_shots/login-20261218/desktop.png)
- [Network listing](../results/login-exploration-20261218/network.txt)

Only the unauthenticated UI and native validation were explored in one MCP browser. Authentication endpoint, method, request mapping, HTTP status, response body and API/UI agreement remain unverified because no authentication attempt was submitted. Existing MCP session console counters included three response-body instrumentation errors from earlier navigation; they are not confirmed login application defects. No confirmed login defect was established. Further authentication exploration needs approved test-account credentials and scope, with secrets excluded from all tool output and evidence.

## Authorized credentialed follow-up

Using CDB credentials directly from root .env, a local Playwright Chromium browser submitted POST `/api/session/login`. Request fields were `email` and `password`; values were excluded. HTTP status was 200. JSON response top-level keys were `active` and `profile`; their values and profile details were deliberately omitted. The browser then reached `/dashboard` with title SCA Contact Database. This confirms login navigation with the configured account; the active value and full body-to-UI mapping were not captured, and no exact success toast was recorded.

MCP remained available for UI exploration but its sandbox could not read local environment files (require/import unavailable). Credentialed exploration therefore used local Playwright, not MCP or the Playwright Test Runner. No password, token, cookie, or profile screenshot was captured. Browser context was closed afterward. Invalid-account attempts, lockout and session persistence remain unverified. Sanitized evidence: [authorized-login.json](../results/login-exploration-20261218/authorized-login.json).

## Planning follow-up using explore-and-test-planning.md

Feature scope is Login at `/login`; the reference prompt's root URL was adapted to the requested feature. No Codegen reference exists. MCP reconfirmed the desktop form and required-field behavior. A synthetic valid-format example.com address with password empty focuses Password and exposes “Please fill out this field.” No authentication submission was made by this probe. Back to home was clicked and reached `/` with title SCA Contact Database. A fresh desktop snapshot is saved as [login-desktop-snapshot-20261218.md](login-desktop-snapshot-20261218.md). Earlier statements listing these two checks as unverified are superseded by this follow-up.

The successful credentialed login evidence remains from the earlier local Playwright exploration; no new success attempt was needed. Only response field names were retained, so active business status and full response/UI agreement remain unverified. No confirmed application defect was found. Potential accessibility and browser-dependent validation issues require the planned checks rather than an assumed defect classification.
