# SCA Inventory Help QA Report

**Source:** [Playwright HTML report](../../../playwright-report/index.html)  
**Recorded run:** 17 December 2026, 09:46:27 PHT (01:46:27 UTC); 41.3 seconds  
**Scope:** SCA-IH-06 Box identifier boundary, using synthetic values on the staging Inventory Help form  
**Browsers:** Chromium, Chrome, Edge, Firefox, WebKit

## Summary

The run executed 20 tests: **10 passed, 10 failed, 0 skipped, 0 blocked**. The five-character values passed in all five browsers. Four-character and six-character attempts failed in every browser because the form's final save received an HTTP 200 response with business `status: 200`, contrary to the approved five-character Box rule. The report provides API success evidence; it does not establish database persistence or downstream delivery.

| Box entered | Observed form value | Result across five browsers |
| --- | --- | --- |
| `QA01` (4 characters) | `QA01` | Failed in all five: final save returned success |
| `QA012` (5 characters) | `QA012` | Passed in all five |
| `QA0123` (6 characters) | `QA012` | Failed in all five: input truncated, then final save returned success |
| `asdas` (5 characters) | `asdas` | Passed in all five |

## Defects

### SCA-IH-06A — Four-character Box can be submitted

**Reproduction:** Open `/inventory-help`; select **Other**; enter `QA01` as Box; fill the other required fields with synthetic data; choose **Submit Message**, then the dialog's **Submit**.

**Expected:** A Box shorter than five characters cannot save.  
**Actual:** The confirmation opens and the save API returns HTTP 200 with business `status: 200`. The test fails at the explicit assertion that this attempt must not save. This occurred in all five browsers.

### SCA-IH-06B — Six-character Box is truncated and submitted

**Reproduction:** Repeat the flow with `QA0123` as Box.

**Expected:** A Box longer than five characters cannot save; silent truncation followed by a successful save does not meet the rule.  
**Actual:** The input value becomes `QA012`; the confirmation opens and the save API returns HTTP 200 with business `status: 200`. The test fails at the explicit assertion that this attempt must not save. This occurred in all five browsers.

## Evidence and limits

- The [HTML report](../../../playwright-report/index.html) contains the 20 recorded test outcomes, browser names, failure assertions, and per-test observations. Its embedded result data shows no retries.
- The test [script](../../../tests/sca/inventory-help/inventory-help.spec.ts) checks the final `POST /api/v1/store-inventory-help` response and its business status for this case.
- This report summarizes the existing run. No tests were executed while preparing it.
- The available HTML report covers only SCA-IH-06. The other planned desktop cases (SCA-IH-01–05 and 07–11) and mobile SCA-IH-10 are **untested in this run**. Their results cannot be inferred from this report.
- Database records, email delivery, and record deletion were outside the approved test scope and were not verified.
