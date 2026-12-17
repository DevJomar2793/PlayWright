# Inventory Help Navigation and Readiness Recheck — December 17, 2026

The root `.env` file loaded successfully. `SCA_BASE_URL` was present, trimmed, and parsed as an HTTPS URL; no value or credential is stored here. The shared root `playwright.config.ts` does not set `use.baseURL`, because it serves more than one application. The Inventory Help feature config does set it. Thus the feature npm command could resolve `page.goto('/inventory-help')`, while invoking this spec directly with the shared root config left the relative URL without a base URL. The root-runner path was verified after the fix by executing SCA-IH-01 successfully.

The separate SCA-IH-08 dialog timeout was a page-readiness race. A direct Chromium diagnostic immediately after navigation found the form visible while the application's delegated `.contact-form button` click handler and `swal` were still absent. Clicking then did nothing. The handler appeared about 194 ms later in a second diagnostic. Playwright MCP, with slower manual steps, opened the confirmation dialog using the same values and an empty SIC #. This supports waiting for the handler after navigation before any test interacts with the form.

No submission request was sent during this investigation. The browser-level observations do not change the confirmed optional status of SIC #.
