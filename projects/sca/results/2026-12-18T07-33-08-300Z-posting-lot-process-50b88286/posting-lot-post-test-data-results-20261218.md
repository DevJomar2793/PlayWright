# Posting LOT read-only test results — 2026-12-18

Scope: approved read-only staging cases. Seller sign-in was the only application POST; no lot creation, offer, or cancellation was submitted. Box selection and cancellation-reason data were generated per run without exposing box identity or credentials in this report.

## Execution sources

| Run | Scope | Passed | Failed | Skipped | Playwright HTML |
| --- | --- | ---: | ---: | ---: | --- |
| 1 | Initial full run | 28 | 5 | 4 | [Open report](html/index.html) |
| 2 | Firefox SCA-LOT-12 correction | 0 | 0 | 1 | [Open report](../2026-12-18T07-46-49-707Z-posting-lot-process-ed072160/html/index.html) |
| 3 | Mobile SCA-LOT-14 dialog and split checks | 0 | 4 | 0 | [Open report](../2026-12-18T07-47-06-738Z-posting-lot-process-8df70b51/html/index.html) |
| 4 | Mobile pending navigation correction | 0 | 0 | 2 | [Open report](../2026-12-18T07-52-53-225Z-posting-lot-process-f346745d/html/index.html) |

The initial full run has 37 attempts: 28 passed, 5 failed, and 4 skipped. Targeted reruns are separate executions; counts are not combined into a single pass rate. A skipped pending-lot check means the fixture was unavailable, not that the behavior passed.

## Case results

| Run | Test ID and name | Browser | Status | Detail | Screenshot |
| --- | --- | --- | --- | --- | --- |
| 1 | SCA-LOT-01 seller entry and Create a LOT navigation | chromium | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-01 seller entry and Create a LOT navigation | chrome | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-01 seller entry and Create a LOT navigation | edge | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-01 seller entry and Create a LOT navigation | firefox | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-01 seller entry and Create a LOT navigation | webkit | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-02 ready box rows and displayed totals | chromium | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-02 ready box rows and displayed totals | chrome | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-02 ready box rows and displayed totals | edge | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-02 ready box rows and displayed totals | firefox | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-02 ready box rows and displayed totals | webkit | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-03 selecting and removing a box updates the local list | chromium | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-03 selecting and removing a box updates the local list | chrome | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-03 selecting and removing a box updates the local list | edge | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-03 selecting and removing a box updates the local list | firefox | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-03 selecting and removing a box updates the local list | webkit | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-04 empty selection does not create a lot | chromium | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-04 empty selection does not create a lot | chrome | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-04 empty selection does not create a lot | edge | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-04 empty selection does not create a lot | firefox | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-04 empty selection does not create a lot | webkit | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-05 create confirmation can be dismissed safely | chromium | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-05 create confirmation can be dismissed safely | chrome | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-05 create confirmation can be dismissed safely | edge | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-05 create confirmation can be dismissed safely | firefox | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-05 create confirmation can be dismissed safely | webkit | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-12 Cancel LOT dialog can be dismissed safely | chromium | skipped | No pending lot available for inspection. | No execution screenshot |
| 1 | SCA-LOT-12 Cancel LOT dialog can be dismissed safely | chrome | skipped | No pending lot available for inspection. | No execution screenshot |
| 1 | SCA-LOT-12 Cancel LOT dialog can be dismissed safely | edge | skipped | No pending lot available for inspection. | No execution screenshot |
| 1 | SCA-LOT-12 Cancel LOT dialog can be dismissed safely | firefox | failed | Script assertion used input value on a contenteditable editor; corrected, but rerun could not reach editor. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-33-08-300Z-posting-lot-process-50b88286/firefox-3289abbce3c4047246d3-71e464932e79eb07b5d1-0.png) |
| 1 | SCA-LOT-12 Cancel LOT dialog can be dismissed safely | webkit | skipped | No pending lot available for inspection. | No execution screenshot |
| 1 | SCA-LOT-15 required requests and console errors | chromium | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-15 required requests and console errors | chrome | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-15 required requests and console errors | edge | passed | Expected read-only assertions passed. | No execution screenshot |
| 1 | SCA-LOT-15 required requests and console errors | firefox | failed | Uncaught page error: NetworkError when attempting to fetch resource. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-33-08-300Z-posting-lot-process-50b88286/firefox-3289abbce3c4047246d3-aacd859e4ef135f96ebd-0.png) |
| 1 | SCA-LOT-15 required requests and console errors | webkit | failed | Uncaught page error: TypeError: Load failed. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-33-08-300Z-posting-lot-process-50b88286/webkit-3289abbce3c4047246d3-c8cd2b7ea276fdc41aec-0.png) |
| 1 | SCA-LOT-14 visible resources and mobile reachability @mobile | mobile-pixel-7 | failed | Posting button absent while mobile information dialog covered the page; dialog handling added. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-33-08-300Z-posting-lot-process-50b88286/mobile-pixel-7-3289abbce3c4047246d3-542ecab5ce8688e0e22c-0.png) |
| 1 | SCA-LOT-14 visible resources and mobile reachability @mobile | mobile-iphone-13 | failed | Posting button absent while mobile information dialog covered the page; dialog handling added. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-33-08-300Z-posting-lot-process-50b88286/mobile-iphone-13-3289abbce3c4047246d3-611b91692e1fd138e48d-0.png) |
| 2 | SCA-LOT-12 Cancel LOT dialog can be dismissed safely | firefox | skipped | No pending lot available for inspection. | No execution screenshot |
| 3 | SCA-LOT-14 create-lot resources and action reachability @mobile | mobile-pixel-7 | failed | Posting action absent from mobile page after information dialog dismissal. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-47-06-738Z-posting-lot-process-8df70b51/mobile-pixel-7-3289abbce3c4047246d3-2560f3400cc4895755bc-0.png) |
| 3 | SCA-LOT-14 create-lot resources and action reachability @mobile | mobile-iphone-13 | failed | Posting action absent from mobile page after information dialog dismissal. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-47-06-738Z-posting-lot-process-8df70b51/mobile-iphone-13-3289abbce3c4047246d3-017f5c355b9ca38d0901-0.png) |
| 3 | SCA-LOT-14 pending term-sheet reachability @mobile | mobile-pixel-7 | failed | Mobile layout hides desktop View My LOTS link; script navigation corrected in run 4. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-47-06-738Z-posting-lot-process-8df70b51/mobile-pixel-7-3289abbce3c4047246d3-026a2712017d26921cc5-0.png) |
| 3 | SCA-LOT-14 pending term-sheet reachability @mobile | mobile-iphone-13 | failed | Mobile layout hides desktop View My LOTS link; script navigation corrected in run 4. | [Sanitized execution screenshot](../../screen_shots/2026-12-18T07-47-06-738Z-posting-lot-process-8df70b51/mobile-iphone-13-3289abbce3c4047246d3-b0b20a9b69902f1eb576-0.png) |
| 4 | SCA-LOT-14 pending term-sheet reachability @mobile | mobile-pixel-7 | skipped | No pending lot available for inspection. | No execution screenshot |
| 4 | SCA-LOT-14 pending term-sheet reachability @mobile | mobile-iphone-13 | skipped | No pending lot available for inspection. | No execution screenshot |

## Findings and limits

- **Mobile posting action:** On both Pixel 7 and iPhone 13, SCA-LOT-14 still fails after dismissing the `ScrapCATapp Info` dialog. Ready boxes display, but the posting action is absent. Reproduce by signing in as the staging seller, opening `/create_lot` on either mobile profile, dismissing the dialog, and looking for “Specify LOT Terms and Post on”. Expected: the action is reachable. Actual: no action is present in the accessibility snapshot. Runs 3 screenshots show the failure.
- **Page errors:** SCA-LOT-15 fails in Firefox and WebKit on uncaught resource-load errors. The ready-box listing request itself succeeded. The failing browser messages are recorded above; the source and impact of the other failed resource are not yet confirmed. The assertion remains strict.
- **Pending lot:** SCA-LOT-12 and the mobile pending term-sheet check could not be confirmed in the latest reruns because this seller had no pending lot. Firefox reached the cancellation editor in run 1 but its assertion was invalid; the corrected assertion has not been exercised.
- **Blocked by scope:** SCA-LOT-06–11 and SCA-LOT-13 are planned data-changing cases and were not scripted or executed. They require a separately approved fixture and submission path. No API contract for creating, offering, or cancelling a lot was invented.
- **Evidence:** Run links above open the preserved Playwright HTML reports. The linked screenshots are sanitized failure captures from their respective executions. Passed and skipped cases have no screenshot. No later supplemental captures were used.
