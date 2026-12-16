# Codegen Process Exploration – Playwright MCP

Act as a Junior QA Engineer specializing in Playwright automation using TypeScript.

Review the provided Playwright Codegen script and use Playwright MCP to explore and understand the entire recorded process.

## Exploration Requirements

- Analyze the provided Codegen script.
- Follow the exact sequence of actions recorded by Codegen.
- Identify the purpose and functionality of each step.
- Explore all buttons, input fields, dropdowns, links, tables, popups, and other elements involved in the process.
- Identify reliable Playwright locators.
- Observe navigation, validation messages, notifications, and UI behavior.
- Inspect API requests and responses triggered during the process.
- Compare displayed UI data against the API response, when applicable.
- Check for console errors, failed network requests, and UI issues.
- Identify missing, redundant, or unnecessary steps in the recorded process.

## Instructions

- Use the provided Codegen script as the primary reference.
- Use Playwright MCP for actual browser exploration.
- Preserve the original process and sequence.
- Focus only on functionalities related to the recorded process.
- Document actual behavior without making assumptions.
- Capture screenshots of identified issues.
- Avoid unauthorized data-modifying actions.
- Do not modify the original Codegen script.
- Do not modify application source code.
- Do not create test cases, test plans, or automation scripts.
- Do not execute an automated test suite.

## Expected Output

Provide an exploration report containing:

- Process overview.
- Complete step-by-step procedure.
- Identified UI elements and locators.
- Observed functionality and behavior.
- API request and response findings.
- Identified bugs and issues.
- Missing or redundant steps.
- Screenshot evidence.
- Blocked or unverified functionalities.

Save the exploration report under `projects/<project>/exploration/` and screenshots under `projects/<project>/screen_shots/`.

Stop after completing the exploration report and wait for my approval before proceeding to the planning phase.
