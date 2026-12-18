# SCA Worker Save random-data plan

**Status:** Data generation prepared. Worker Save scripting and execution remain blocked until the external prerequisites below are confirmed.

## Generated data for each authorized run

Use a cryptographically random run identifier and distinct case identifiers. Generate all values at runtime, never reuse recorded Codegen values, and record only non-sensitive identifiers needed for reproduction and cleanup.

| Field | Generation rule | Constraint or purpose |
| --- | --- | --- |
| Last Name / First Name | Randomly select synthetic names from a maintained QA-only list | Nonempty, no customer data. |
| User Name | Read the seller-specific prefix from the form and append a unique random case suffix | Observe the current prefix; do not hardcode or reuse the recorded username. |
| E-mail Address | `qa.worker.<run-id>.<case-id>@<approved-QA-domain>` | Generate the local part. The domain must be confirmed as QA-controlled before Save. |
| Password | Generate a high-entropy random value in memory for each created Worker | Never write the value to logs, traces, screenshots, reports, or source. Clear the visible `type=text` field before any diagnostic capture. |
| Mobile Number | Generate ten digits in the fictional `20255501xx` range | Fits the observed ten-digit mask. Confirm this range is permitted by the QA owner before Save. |

For empty, malformed, whitespace, and boundary cases, derive invalid variations from the same run identifier. Record the variation name and result, not the password or full request body. Register response listeners before Save and compare the request's expected field names and non-secret values with the form; report only a boolean password-presence and password-length check. Capture the HTTP status and JSON body with sensitive values redacted. For SCA-WORKER-08, require the UI success feedback and exactly one matching Worker List row after Save. The earlier staging exploration observed list navigation without a visible success message, so a missing message must remain a failure rather than be treated as success.

## Duplicate fixture and cleanup

The test can create one uniquely named QA Worker during an authorized setup step, then use that Worker as the duplicate username and email fixture. This avoids reusing unrelated existing records. Record its ID privately and clean up both the fixture and any successful SCA-WORKER-08 record through the approved cleanup action. A fixture created by the test is still a data-changing Save and cannot be created before authorization. Cleanup must be verified from the resulting Worker List or approved read-only API.

## External prerequisites still required

1. Confirm the QA-controlled mailbox domain or unique-address pattern. A generated `example.com` or `example.invalid` address does not establish mailbox ownership.
2. Confirm that `20255501xx` is an approved staging mobile range, or provide a different allowed range.
3. Designate the cleanup owner and authorized cleanup method for generated Workers.
4. Authorize Worker Save submissions and cleanup in staging. The automation may own cleanup if explicitly designated.

The existing read-only script can continue without these prerequisites. SCA-WORKER-05–08 and the server portion of 09 remain blocked until they are supplied.
