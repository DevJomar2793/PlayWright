# CDB Authorization — read-only exploration

Date: 2026-12-28 (Asia/Manila)  
Target: `https://cdb.dev.ckt.ph/authorization`, authenticated CDB Staging session  
Method: Playwright MCP, actual authenticated GET requests, and a browser non-read route guard. This is exploration, not an automated test execution. No Save or Test connection action was clicked.

## Observed behavior

| Area | Sanitized observation |
| --- | --- |
| Page | Route `/authorization`; headings Authorization, Sender details, SMTP server, Sender account. One form, eight inputs, one select, Test connection and Save authorization buttons. No table or pagination. |
| Browser reads | On reload, actual `GET /api/session` and `GET /api/sender` each returned HTTP 200. No console error or failed network request occurred during that reload. |
| Sender API | Direct authenticated `GET /api/sender` returned HTTP 200, `application/json`, and an object with `storage`, `sender_name`, `sender_email`, `reply_to`, `smtp_host`, `smtp_port`, `smtp_security`, `smtp_username`, `has_password`, `configured`, `connection_status`, `checked_at`, and `updated_at`. Observed types were strings except numeric `smtp_port` and boolean `has_password`/`configured`. At this snapshot, configuration was present, a saved password was indicated, security was `starttls`, and connection status was `verified`. No stored field values or timestamps were retained. |
| Sender fields | Sender name: optional text, `maxlength=100`; Sender email: required email, `maxlength=254`; Reply-to email: optional email, `maxlength=254`. Values were not recorded. |
| SMTP fields | SMTP hostname: required text, `maxlength=253`; SMTP port: required number, `min=1`, `max=65535`; SMTP username: optional text, `maxlength=254`; SMTP password: optional password field with placeholder indicating saved password can be kept blank. A separate unchecked checkbox was labeled Remove the saved password. No password value was read or logged. |
| Security | SMTP security select had three enabled choices: STARTTLS (`starttls`, selected), SSL / TLS (`ssl`), and None (local server) (`none`). This is the observed control state, not an approved policy on acceptable security modes. |
| Native validity | Unsaved empty Sender email and SMTP hostname set `valueMissing=true`; malformed email set `typeMismatch=true`; port `65536` set `rangeOverflow=true`; ports `1` and `65535` were valid. Filling port `0` resulted in an empty retained value and `valueMissing=true`, apparently due to client-side input handling. This was not submitted, so no backend rule was verified. |
| Narrow viewport | At 390×844, Test connection and Save authorization remained visible, all eight inputs were present, and document horizontal overflow was false. Other viewport/browser combinations were not explored. |
| Data integrity | During unsaved input exploration, no non-read request was observed. Inputs were restored/reloaded. Fresh sender GET data compared equal after the interaction. |

The exact Save and Test connection request contracts, status codes, response bodies, user feedback, external effects, and persistence behavior were **not** explored. Clicking Test connection could contact an SMTP server; Save could change delivery credentials. The route guard was a safety measure and was not used to simulate a successful operation. Actual API evidence is distinct from any mocked response; no responses were mocked. See [sanitized MCP evidence](../../results/authorization/sanitized-mcp-evidence-2026-12-28.json). No screenshots were captured because the page displays email, host, and credential configuration.

## Unresolved requirements and risks

- Confirm who may view or change sender settings, whether account roles differ, and whether the page intentionally exposes configuration metadata to the current account.
- Confirm validation rules for email, hostname, port, sender name, SMTP username, and password removal. DOM attributes and native validity are observed implementation behavior, not approved business requirements.
- Confirm whether `none` is permitted in Staging and under what security policy. Do not infer that the enabled option is approved for production.
- Confirm Save behavior, API endpoint/method, acceptable response, field mapping, password preservation, audit effects, and rollback/retention procedure before any write test.
- Confirm Test connection behavior, API endpoint/method, SMTP traffic or email delivery effects, account limits, and a safe approved test server before invoking it.
- Investigate port `0` clearing behavior against approved UX requirements. It is an observation, not a confirmed defect.
- Cross-browser, full responsive, unauthorized-role, backend negative, and session-expiry coverage remain untested or blocked by missing requirements/authorization.

No confirmed product defect was established. No application source or automation script was changed.
