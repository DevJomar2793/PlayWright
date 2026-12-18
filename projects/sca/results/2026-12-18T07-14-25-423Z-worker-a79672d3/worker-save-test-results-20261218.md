# SCA Worker Save test results — 2026-12-18

## Source runs

- Primary Save run (2026-12-18T06-45-54-874Z-worker-966df716): [Playwright HTML](../2026-12-18T06-45-54-874Z-worker-966df716/html/index.html) and [JSON](../2026-12-18T06-45-54-874Z-worker-966df716/results.json).
- Corrected missing-field and input rerun (2026-12-18T06-55-09-075Z-worker-905f4e06): [Playwright HTML](../2026-12-18T06-55-09-075Z-worker-905f4e06/html/index.html) and [JSON](../2026-12-18T06-55-09-075Z-worker-905f4e06/results.json).
- Mocked duplicate UI run (2026-12-18T07-10-35-897Z-worker-f4f21a85): [Playwright HTML](../2026-12-18T07-10-35-897Z-worker-f4f21a85/html/index.html) and [JSON](../2026-12-18T07-10-35-897Z-worker-f4f21a85/results.json).
- Actual duplicate API run (2026-12-18T07-14-25-423Z-worker-a79672d3): [Playwright HTML](html/index.html) and [JSON](results.json).

Other diagnostic reruns are preserved in their original run folders; they are not substituted for the selected outcomes above. Mocked responses are clearly labeled and are not backend evidence.

## Outcome

The primary Save run selected 14 Chromium attempts: **8 passed, 6 failed, 0 skipped**. It contains the only intended new-worker creation. Targeted corrections later passed the missing-username, malformed-email, and initial-prefix checks. The latest duplicate checks passed: two **actual backend API** requests and two **mocked frontend response** checks. SCA-WORKER-08 still fails its visible success-feedback assertion even though its actual Save API and Worker List assertions passed.

The earlier read-only Worker run covered 42 browser attempts (28 passed, 14 failed); see [its separate report](../2026-12-18T06-02-46-486Z-worker-6fbfb172/worker-read-only-test-results-20261218.md). Those results are not included in the Save counts.

## API and UI evidence

| Scenario | Source | HTTP / body | UI and final state |
| --- | --- | --- | --- |
| SCA-WORKER-06 duplicate username | Actual API | HTTP 200; `{"Message":404,"Result":"Username already exists"}` | Worker List stayed at 34 rows. |
| SCA-WORKER-06 duplicate username feedback | Mocked API response | Mocked HTTP 200 with the observed duplicate body | `ERROR!` / `Username already exists!` / `Back`; no backend POST. |
| SCA-WORKER-07 duplicate email | Actual API | HTTP 200; `{"Message":403,"Result":"Email already exists"}` | Worker List stayed at 34 rows. |
| SCA-WORKER-07 duplicate email feedback | Mocked API response | Mocked HTTP 200 with the observed duplicate body | `ERROR!` / `Email already exists!` / `Back`; no backend POST. |
| SCA-WORKER-08 creation | Actual UI-triggered API | HTTP 200; `{"Message":202,"Result":"Success"}` | Exactly one matching new Worker List row; no visible success feedback. |

The actual Save request contained `seller_id`, `last_name`, `first_name`, `username`, `email`, `mobile_number`, and `password`. SCA-WORKER-08 verified each safe field against the form and checked password equality in memory without attaching its value. The success attachment records the generated QA account path `/workerEdit_pw/2530`.

## Defects and limitations

1. **Missing success feedback (SCA-WORKER-08).** Reproduce with one valid generated Worker and click Save. Expected: visible success message and one matching list row. Actual: HTTP 200 success and one matching row, but no success message was captured. The new Worker remains in staging as authorized.
2. **Cleared username did not prevent creation in the initial negative setup.** Two first-run probes filled a generated username, cleared the visible field, then clicked Save. The page navigated to the list, which contained workers with the previously entered usernames. The corrected tests leave the initial prefix untouched and pass without a Worker write. The original sequence remains a possible stale form-state issue; it was not repeated to avoid more accounts.
3. **Original duplicate UI submissions stopped before POST.** They showed `Username Invalid!` after Save. The backend was verified separately with actual API duplicate requests; frontend response handling was verified separately with mocks. The original UI path to a real duplicate response remains unverified.
4. **Direct malformed-value backend enforcement is unverified.** The UI blocks the tested malformed email and prefix-only username before POST. No dry-run or rollback is confirmed, and accounts cannot be deleted, so the test does not claim a server-side invalid-value result.
5. **Other browser projects for Save remain unexecuted.** Chromium was selected to limit permanent account creation. No email-delivery or verification flow was observed in the Worker registration scope.

## Permanent generated records

The primary Save run left three generated QA Worker records visible in the list: IDs **2529** and **2531** from the initial cleared-field negative setup, and ID **2530** from SCA-WORKER-08. No existing Worker was modified. The user authorized generated records to remain in staging. The later actual duplicate API run kept the Worker List at 34 rows for both requests; mocked UI checks sent no backend POST. Passwords are omitted from all report content.

## Primary-run case details

| Case | Browser | Status | Relevant detail | Screenshot |
| --- | --- | --- | --- | --- |
| SCA-WORKER-05 rejects missing all before a Worker API write | chromium | passed | — | None captured |
| SCA-WORKER-05 rejects missing last name before a Worker API write | chromium | passed | — | None captured |
| SCA-WORKER-05 rejects missing first name before a Worker API write | chromium | passed | — | None captured |
| SCA-WORKER-05 rejects missing username before a Worker API write | chromium | failed | Initial cleared-field setup navigated to list; revised initial-prefix case passed later. | [Sanitized capture](../../screen_shots/2026-12-18T06-45-54-874Z-worker-966df716/chromium-fc2e6a6f1bfc187e0814-1490953e726bedd4cac6-0.png) |
| SCA-WORKER-05 rejects missing email before a Worker API write | chromium | passed | — | None captured |
| SCA-WORKER-05 rejects missing password before a Worker API write | chromium | passed | — | None captured |
| SCA-WORKER-05 rejects missing mobile before a Worker API write | chromium | passed | — | None captured |
| SCA-WORKER-06 rejects a duplicate QA username | chromium | failed | UI stopped before POST with `Username Invalid!`; revised backend and mocked-UI checks passed later. | [Sanitized capture](../../screen_shots/2026-12-18T06-45-54-874Z-worker-966df716/chromium-fc2e6a6f1bfc187e0814-86760c44fa7584bf28bf-0.png) |
| SCA-WORKER-07 rejects a duplicate QA email | chromium | failed | UI stopped before POST with `Username Invalid!`; revised backend and mocked-UI checks passed later. | [Sanitized capture](../../screen_shots/2026-12-18T06-45-54-874Z-worker-966df716/chromium-fc2e6a6f1bfc187e0814-a8191ab383e113281c13-0.png) |
| SCA-WORKER-08 creates one QA Worker and checks the final list state | chromium | failed | API and list checks passed; visible success feedback absent. | [Sanitized capture](../../screen_shots/2026-12-18T06-45-54-874Z-worker-966df716/chromium-fc2e6a6f1bfc187e0814-346be42bd5827b2f5aab-0.png) |
| SCA-WORKER-09 email and username input boundaries do not save a worker | chromium | passed | — | None captured |
| SCA-WORKER-09 rejects email without at sign on Save | chromium | failed | Received `Email Invalid!`; corrected exact-message check passed later. | [Sanitized capture](../../screen_shots/2026-12-18T06-45-54-874Z-worker-966df716/chromium-fc2e6a6f1bfc187e0814-0537dde8108a7b86e17c-0.png) |
| SCA-WORKER-09 rejects whitespace email on Save | chromium | passed | — | None captured |
| SCA-WORKER-09 rejects username prefix only on Save | chromium | failed | Initial cleared-field setup navigated to list; revised initial-prefix case passed later. | [Sanitized capture](../../screen_shots/2026-12-18T06-45-54-874Z-worker-966df716/chromium-fc2e6a6f1bfc187e0814-0ffbe0e702d1c6de6e44-0.png) |

## Evidence handling

Linked captures are masked execution screenshots. The SCA-WORKER-08 success screenshot is attached to its original Playwright test result; original raw credentials and passwords are not included. The mocked duplicate responses are labeled `mocked` in machine-readable attachments and never counted as backend passes.
