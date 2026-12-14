# SCA landing automation review

Status: awaiting QA approval before execution.

The user approved the [landing plan](../plan/landing-test-plan.md) in this conversation. The new [landing spec](../../../tests/sca/landing/landing.spec.ts) implements ready cases LP-01 through LP-19. LP-20 requires further native-control and fullscreen exploration. It remains documented in the plan.

## Coverage reviewed

- Public content, all seven navigation actions, six images, the confirmed sales mask, and controls at the three explored widths are covered. Image checks tolerate normal pixel rounding while checking proportions.
- Quote assertions use the actual Today API record for that page load and compare its platinum, palladium, and rhodium numbers with the displayed values. Listener registration precedes navigation.
- LP-12 through LP-14 explicitly establish the input values, verify the exact feedback below Password, keep the homepage URL and visible login controls, and observe zero sign-in POSTs through completed inline validation.
- Homepage readiness waits for the observed jQuery login click binding and a complete document. This implementation dependency should be rechecked if SCA changes its initialization. Navigation checks await both the document response and final URL.
- LP-15 retains the no-overflow expectation at 768 px. The observed two-pixel overflow should surface as a failure if still present. Video assertions preserve playback, pause, resume, volume, mute, and the observed MP4 source. Native controls remain pending LP-20 exploration.
- LP-19 observes a stationary page through quote display, captures network status and browser errors, and checks for observed errors or failed requests. A sales request still pending at the end of that window remains unclassified. The test does not establish an unlimited observation period.

## Configuration and file placement

The feature configuration reuses the root's five desktop browser definitions and 60-second UI settings with the existing 180-second overall budget. It runs one worker and zero retries. Desktop projects exclude the 390 px checks by tag. Both explicit mobile projects select those checks. Each case uses Playwright's fresh page/context fixture.

The direct package command is `npm run test:sca-landing`. It selects the feature configuration, which discovers only `landing.spec.ts`. The run directory is `projects/sca/results/<run-id>/`. Playwright test output uses `artifacts/`, HTML uses the sibling `html/`, and JSON uses `results.json` in that run directory. The separate output directories prevent the HTML reporter clash. Failure screenshots use `projects/sca/screen_shots/<run-id>/` with input masking. Their location is annotated in results to avoid an extra screenshot copy in the HTML data directory.

## Non-executing verification

| Selection | Discovered checks |
| --- | --- |
| Default five desktop browsers | 110 in one spec, 22 per browser |
| Edge | 22 in one spec |
| Chrome and Edge | 44 in one spec |
| Pixel 7 and iPhone 13 mobile projects | 6 in one spec, 3 per profile |

Discovery loaded the TypeScript and verified selection. Runtime UI assertions, screenshots, and report generation await the separate execution approval. The plan approval status and its evidence links were updated in place.
