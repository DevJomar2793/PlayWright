Act as a Junior QA Engineer.

Use Playwright MCP to thoroughly explore the entire login process before creating any automation scripts. Follow the existing instructions in `AGENTS.md`.

**Explore and validate the following:**

- **Texts** — Check all labels, placeholders, instructions, validation messages, and error messages.
- **Buttons** — Verify visibility, clickability, enabled and disabled states, and functionality.
- **Input Boxes** — Check username and password fields, typing behavior, password masking, required-field validation, and whitespace handling.
- **Links** — Verify Forgot Username/Password, Sign Up, and Contact Us links.
- **UI Layout** — Check alignment, spacing, overlapping elements, and the position of validation messages.
- **Popups** — Verify popup content, visibility, close functionality, and when each popup should appear.

**Explore the following login scenarios:**

1. Empty username and password.
2. Valid username with empty password.
3. Empty username with password.
4. Incorrect username and password.
5. Correct username with incorrect password.
6. Incorrect username with password.
7. Whitespace-only inputs.
8. Correct username and password using authorized test credentials.
9. Login using the Enter key.
10. Successful login redirection and logout.

**API Response Validation:**

- Identify the API endpoint and HTTP method used during login.
- Monitor the request payload, response status code, and response body.
- Verify that the API response matches the displayed feedback or popup.
- Check whether unnecessary API requests are triggered when required fields are empty.
- Verify successful and unsuccessful authentication responses.
- Do not expose passwords, authentication tokens, or sensitive information in reports.

**Exploration requirements:**

- Verify the actual application behavior for every scenario.
- Identify reliable Playwright locators.
- Record the exact validation messages displayed below the password input.
- Identify potential bugs, inconsistent behavior, and timing issues.
- Capture screenshots as supporting evidence.
- Distinguish actual application defects from observations requiring confirmation.

**Exploration report:**

Include the test case ID, scenario, test steps, expected result, actual result, API response, recommended locator, and status.

**File organization:**

- Exploration reports: `projects/sca/exploration/`
- Test plans: `projects/sca/plan/`
- Screenshots: `projects/sca/screen_shots/`
- Test results: `projects/sca/results/`
- Future automation scripts: `tests/sca/login/`

Do not create or modify automation scripts or application source code yet. Complete the exploration and wait for my approval before proceeding with automation.
