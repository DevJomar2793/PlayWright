# SCA cross-browser validation

Environment: https://www-test.scrapcatapp.com/
Date: 2026-12-14 (Asia/Manila)

The table lists each actual run. Combined runs and rechecks contain repeated cases. Browser labels in the embedded HTML report data were verified against every test entry.

| Run | Browser project | Passed | Failed | Skipped | Blocked | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| Login | chromium | 7 | 5 | 0 | 0 | [HTML](../20261214-032604-login-067cb0d4/html/index.html) · [JSON](../../test-results/20261214-032604-login-067cb0d4/results.json) |
| Login | chrome | 8 | 4 | 0 | 0 | [HTML](../20261214-032604-login-a8578867/html/index.html) · [JSON](../../test-results/20261214-032604-login-a8578867/results.json) |
| Login | edge | 8 | 4 | 0 | 0 | [HTML](../20261214-032604-login-97c509c4/html/index.html) · [JSON](../../test-results/20261214-032604-login-97c509c4/results.json) |
| Login | firefox | 10 | 2 | 0 | 0 | [HTML](../20261214-032743-login-3379459e/html/index.html) · [JSON](../../test-results/20261214-032743-login-3379459e/results.json) |
| Login | webkit | 10 | 2 | 0 | 0 | [HTML](../20261214-032743-login-b62522db/html/index.html) · [JSON](../../test-results/20261214-032743-login-b62522db/results.json) |
| Login · combined | chrome | 10 | 2 | 0 | 0 | [HTML](../20261214-032749-login-0834574b/html/index.html) · [JSON](../../test-results/20261214-032749-login-0834574b/results.json) |
| Login · combined | edge | 8 | 4 | 0 | 0 | [HTML](../20261214-032749-login-0834574b/html/index.html) · [JSON](../../test-results/20261214-032749-login-0834574b/results.json) |
| Landing · initial desktop matrix | chromium | 26 | 1 | 0 | 0 | [HTML](../20261214-032826-landing-c63bf533/html/index.html) · [JSON](../../test-results/20261214-032826-landing-c63bf533/results.json) |
| Landing · initial desktop matrix | chrome | 26 | 1 | 0 | 0 | [HTML](../20261214-032826-landing-c63bf533/html/index.html) · [JSON](../../test-results/20261214-032826-landing-c63bf533/results.json) |
| Landing · initial desktop matrix | edge | 26 | 1 | 0 | 0 | [HTML](../20261214-032826-landing-c63bf533/html/index.html) · [JSON](../../test-results/20261214-032826-landing-c63bf533/results.json) |
| Landing · initial desktop matrix | firefox | 27 | 0 | 0 | 0 | [HTML](../20261214-032826-landing-c63bf533/html/index.html) · [JSON](../../test-results/20261214-032826-landing-c63bf533/results.json) |
| Landing · initial desktop matrix | webkit | 23 | 4 | 0 | 0 | [HTML](../20261214-032826-landing-c63bf533/html/index.html) · [JSON](../../test-results/20261214-032826-landing-c63bf533/results.json) |
| Landing · mobile | mobile-pixel-7 | 10 | 0 | 0 | 0 | [HTML](../20261214-032833-landing-7101836a/html/index.html) · [JSON](../../test-results/20261214-032833-landing-7101836a/results.json) |
| Landing · mobile | mobile-iphone-13 | 9 | 0 | 0 | 0 | [HTML](../20261214-032833-landing-7101836a/html/index.html) · [JSON](../../test-results/20261214-032833-landing-7101836a/results.json) |
| Landing · keyboard and archive recheck | chromium | 4 | 0 | 0 | 0 | [HTML](../20261214-033334-landing-08fe1608/html/index.html) · [JSON](../../test-results/20261214-033334-landing-08fe1608/results.json) |
| Landing · keyboard and archive recheck | chrome | 4 | 0 | 0 | 0 | [HTML](../20261214-033334-landing-08fe1608/html/index.html) · [JSON](../../test-results/20261214-033334-landing-08fe1608/results.json) |
| Landing · keyboard and archive recheck | edge | 4 | 0 | 0 | 0 | [HTML](../20261214-033334-landing-08fe1608/html/index.html) · [JSON](../../test-results/20261214-033334-landing-08fe1608/results.json) |
| Landing · keyboard and archive recheck | firefox | 4 | 0 | 0 | 0 | [HTML](../20261214-033334-landing-08fe1608/html/index.html) · [JSON](../../test-results/20261214-033334-landing-08fe1608/results.json) |
| Landing · keyboard and archive recheck | webkit | 4 | 0 | 0 | 0 | [HTML](../20261214-033334-landing-08fe1608/html/index.html) · [JSON](../../test-results/20261214-033334-landing-08fe1608/results.json) |

## Findings

- Login whitespace feedback and the incorrect password accessible name failed on all five desktop browsers. See the [earlier login report](../20261213-164230-login-1ec29a09/login-report.md) for reproduction steps. Chromium, Chrome, and Edge also had intermittent invalid-user response timeouts across runs. Chromium missed username-only feedback in its individual run. These results do not establish an engine defect.
- Landing LP-12 left the validation container empty on Chromium, Chrome, and Edge in the desktop matrix. Firefox and WebKit passed the same assertion. The [earlier targeted Chromium run](../20261214-031615-landing-5b524a32/html/index.html) passed, and both touch profiles showed the message in this matrix. Cause remains unconfirmed.
- The initial WebKit run failed the three keyboard checks and the archive navigation check. A local probe confirmed macOS WebKit reaches links and buttons with Option+Tab. The archive path had two visible matching anchors. The revised test uses the named archive button and the configured keyboard traversal shortcut. All 20 affected checks passed across the five browsers in the recheck. The rest of the desktop matrix was not rerun after those two changes.
- The iPhone 13 mobile project excludes the CDP swipe check because raw touch dispatch requires Chromium. The Pixel 7 project ran that check. Both profiles retained the shared responsive and tap checks.
- Two planned authenticated login cases and the manual physical-device landing case remain blocked outside the automated runs. CDB recognized the shared browser configuration and currently has no automation specs.

[Implementation and discovery review](../../reviews/cross-browser-review.md)
