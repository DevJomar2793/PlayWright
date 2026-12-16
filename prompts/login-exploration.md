# Login Exploration – Playwright MCP

Act as a Junior QA Engineer specializing in Playwright automation testing using TypeScript.

Use Playwright MCP to explore and understand the entire login procedure before creating an automation script.

## 1. Login Page Exploration

Explore and check the following:

- Page title, text, descriptions, and logo.
- Username or email input field.
- Password input field.
- Login button.
- Show/Hide Password functionality.
- Remember Me checkbox, if available.
- Forgot Password and other available links.
- Required field validation.
- Error messages, notifications, and popups.
- UI alignment, spacing, and overlapping elements.

## 2. Login Scenarios

Explore the following scenarios:

| Scenario              | Username        | Password        |
| --------------------- | --------------- | --------------- |
| Valid credentials     | Valid           | Valid           |
| Incorrect password    | Valid           | Invalid         |
| Incorrect username    | Invalid         | Valid           |
| Invalid credentials   | Invalid         | Invalid         |
| Empty username        | Empty           | Valid           |
| Empty password        | Valid           | Empty           |
| Empty credentials     | Empty           | Empty           |
| Whitespace validation | Whitespace only | Whitespace only |

For each scenario:

- Observe the actual login behavior.
- Identify validation messages and popups.
- Verify whether an API request is triggered.
- Verify successful login redirection.
- Verify that unsuccessful login attempts do not establish an authenticated session.

Use separate unauthenticated sessions and avoid triggering account lockouts.

## 3. API Exploration

Inspect the actual login API request using Playwright MCP.

Identify the following:

- API endpoint.
- HTTP request method.
- Request payload structure.
- HTTP response status.
- Response body structure.
- Successful and unsuccessful authentication responses.
- Relationship between the API response and UI feedback.

Do not expose passwords, authentication tokens, or session cookies.

## 4. Instructions

- Use Playwright MCP for actual browser exploration.
- Use only the authorized testing environment and provided test credentials.
- Identify reliable Playwright locators.
- Document the actual behavior of each scenario.
- Check browser console errors and failed network requests.
- Capture screenshots of identified issues.
- Do not invent expected results, API endpoints, or response properties.
- Report blocked or unverified functionalities.
- Exclude mobile responsive testing.
- Do not modify application source code.
- Do not create an automation script yet.

## 5. Expected Output

Provide the following:

- Complete login procedure.
- Identified UI elements and locators.
- Login scenario exploration results.
- API request and response findings.
- Validation messages and popups.
- Identified bugs and issues.
- Screenshot evidence when applicable.
- Recommended automation test cases.

Save the exploration report under `projects/<project>/exploration/` and screenshots under `projects/<project>/screen_shots/`.

Present the exploration results and wait for my approval before proceeding with test planning and automation script development.
