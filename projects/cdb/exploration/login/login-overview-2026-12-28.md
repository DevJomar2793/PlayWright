# CDB Login — read-only exploration

Date: 2026-12-28 (Asia/Manila)  
Target: `https://cdb.dev.ckt.ph/login`, CDB Staging  
Method: Playwright MCP in a fresh unauthenticated browser context, plus one read-only visit in the existing authenticated context. A non-read route guard was active in the fresh context. No credentials were submitted and no authentication POST was sent. This was exploration, not a Playwright Test execution.

## Observed behavior

| Area | Sanitized observation |
| --- | --- |
| Initial page | `/login` displayed a Welcome back heading, one form, Email address and Password labels, a Show password button, a Log in submit button, a brand link to `/`, and Back to home link to `/`. The fresh-context initial load produced no observed `/api/` request, console error, network failure, or blocked non-read request. |
| Email input | `type=email`, `required`, `maxlength=254`, `autocomplete=username`, placeholder `you@example.com`. Empty input set native `valueMissing=true`; a synthetic malformed address set `typeMismatch=true`. A syntactically valid synthetic address passed native format validity. No address was logged or retained. |
| Password input | `type=password`, `required`, `autocomplete=current-password`; no declared `maxlength`. Empty input set native `valueMissing=true`. Show password changed its type to `text` and changed the control to Hide password; Hide restored `type=password`. Only a synthetic unsent value was used. |
| Invalid browser submission | Clicking Log in with both fields empty stayed on `/login`; both required flags were true and no request was sent. With malformed email and a nonempty synthetic password, clicking Log in again stayed on `/login`, retained the entered password, showed email type mismatch, and sent no request. These are native/browser-side observations, not backend rejection evidence. |
| Navigation | In a fresh unauthenticated context, clicking Back to home ended on `/login`. Visiting `/login` from the previously authenticated browser context also displayed the login form at `/login`. No intended redirect rule is inferred from either observation. |
| Narrow viewport | At 390×844, email, password, Log in, and Show password controls were visible; document horizontal overflow was false. Other viewports and browser engines were not explored. |

The actual login endpoint, method, payload, response schema, session-cookie behavior, successful destination, rejected-credential feedback, rate limiting, lockout, and logout behavior were **not** established because no credential submission was authorized for this exploration. No response was mocked. No screenshots, credentials, cookies, tokens, or raw form values were saved. See [sanitized MCP evidence](../../results/login/sanitized-mcp-evidence-2026-12-28.json).

## Unresolved requirements and risks

- Confirm expected successful login destination, session behavior, authenticated visit to `/login`, and Back to home behavior.
- Confirm approved account, bounded authentication POST budget, response contract, and evidence handling before an actual positive or server-negative login test. Do not reuse authorization from another feature's exploration.
- Confirm required-field, email-format, password-length, error-message, accessibility, and security requirements. Current HTML attributes and native validity are observed implementation behavior only.
- Confirm policy for invalid-credential attempts, rate limits, account lockouts, MFA, password reset, and session expiry. No assumptions are made from absent controls.
- Confirm cross-browser and responsive matrix; only one MCP browser at desktop and one narrow viewport were observed.

No confirmed application defect was established. No application source or automation script was changed.
