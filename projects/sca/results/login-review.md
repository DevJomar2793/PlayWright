# SCA login automation review

## Revised plan review

The [approved login plan](../plan/login-test-plan.md) and [latest exploration](../exploration/login-exploration.md) inform the [revised spec](../../../tests/sca/login/login.spec.ts). The suite covers SCA-LOGIN-01 through SCA-LOGIN-17, with separate executions of SCA-LOGIN-03 for the synthetic and configured usernames. Cases 13–15 and 17 now cover button sign-in, recognized-user password rejection, cancel and confirm sign-out, signed-out Dashboard access, and successful sign-in by Enter.

The suite registers authentication response listeners before submitting and checks the HTTP and business statuses specified in the plan. The whitespace feedback and Password accessible-name assertions retain their expected behavior. Authenticated cases pass credential values outside Playwright's fill-step logs and mask account-page content in failure screenshots. The existing feature command and report locations were reused.

Strict TypeScript checking passed. Playwright discovery found 90 instances across Chromium, Chrome, Edge, Firefox, and WebKit, 18 on Edge alone, and 36 with Chrome and Edge selected together. Only `login.spec.ts` was discovered. The revised script awaits QA execution approval. Browser outcomes remain unverified.

## Prior review

The earlier spec covered cases 01–12 and 16. Cases 13–15 were blocked after the configured account returned HTTP 200 with business status 404 and did not establish a session.

The spec verifies exact required-field messages below Password, absence of a popup and sign-in POST during that validation window, Enter activation, unknown-user API and dialog behavior, popup dismissal, and navigation to the three related public pages. The whitespace feedback and password accessible-name assertions retain the expected behavior for the observed issues. UI waits use the shared settings. The test waits for the observed login click binding before interaction and captures masked failure screenshots in `projects/sca/screen_shots/<run-id>/`.

The feature configuration writes test output, HTML, and JSON under `projects/sca/results/<run-id>/`, with separate sibling directories for artifacts and HTML. It discovers only `login.spec.ts`. The direct package command `npm run test:sca-login -- --list --reporter=line` discovered 65 tests in one file, 13 each across the five desktop browsers. Discovery loaded the configuration and spec. Browser test execution awaits the separate QA approval required by `AGENTS.md`.
