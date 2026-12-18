# Dashboard script review

Status: implementation reviewed; application tests not executed.

Files: tests/cdb/dashboard/dashboard.spec.ts and playwright.config.ts. Command: npm run test:cdb-dashboard. All 14 plan IDs are represented; eight explicitly blocked cases preserve the unverified API, date/filter, menu, recovery and permission requirements. Implemented checks cover unauthenticated redirect, authenticated sections, existing empty activity, navigation hrefs, recent-template edit/compose href correspondence, and mobile image/overflow/media checks. Href checks do not prove destination workflows or perform create/edit/send actions.

The authenticated group uses one login and a shared read-only context, with dashboard reload before each case. This is an explicit isolation tradeoff to meet the plan's bounded-login requirement; cases must not change server data or rely on a previous case's state. The selected project's viewport/device settings are carried into the context. Context closes after the group; no storage state is retained. CDB_DASHBOARD_AUTH_PROJECT must name one approved browser. Configuration uses one worker, zero retries, and no screenshots/traces/video. Credential values and profile/record data are excluded from attachments. Existing sanitized exploration screenshots remain layout-only evidence.

Checks completed: TypeScript passed with NodeNext resolution; discovery found 65 default desktop entries, 13 Edge entries, 26 Chrome/Edge entries, and two mobile entries. Discovery is not execution. JSON outputs from discovery contain no test attempts. Whitespace validation passed before the final device-settings adjustment; that adjustment also passed TypeScript.

Limits: API response/business mapping remains blocked. Empty-state and recent-template checks depend on existing fixtures and report their absence explicitly. Populated messages, permission variants, menu behavior and full keyboard/resource appearance checks require additional exploration. The session endpoint's 200 response is asserted alongside the unauthenticated login redirect, not treated as authentication success. No database verification or backend write is claimed.

Next: approve script execution and select the single authenticated browser. No new execution report is generated before actual execution evidence exists.
