# Dashboard Exploration – Playwright MCP

Act as a Junior QA Engineer specializing in Playwright automation testing using TypeScript.

Use Playwright MCP to explore the entire dashboard after successfully logging in with authorized test credentials.

## 1. Dashboard Exploration

Explore and validate the following, if available:

- **Header and Sidebar** – Navigation menus, dropdowns, logos, and icons.
- **Text and Content** – Headings, labels, descriptions, and readability.
- **Dashboard Cards** – Displayed values, totals, counts, and clickable functionality.
- **Tables** – Columns, records, sorting, pagination, and clickable rows.
- **Search and Filters** – Search functionality, dropdown options, date filters, and reset functionality.
- **Buttons and Links** – Functionality, navigation, and destination pages.
- **Popups and Modals** – Opening, closing, and available controls.
- **Account Menu** – Profile, settings, and logout functionality.
- **UI Design** – Alignment, spacing, overlapping elements, and clipped content.
- **Loading and Empty States** – Loading indicators, missing data, and error messages.

## 2. API and Data Validation

- Identify all API requests associated with the dashboard.
- Inspect actual endpoints, HTTP methods, request parameters, response status, and response bodies.
- Compare dashboard card values, charts, and table records against the API response.
- Verify that search and filters display the corresponding data.
- Validate dashboard values against the database if authorized read-only access is available.
- Check failed network requests and browser console errors.
- Do not expose sensitive information or authentication credentials.

## 3. Exploration Instructions

- Explore the dashboard from top to bottom.
- Explore all available clickable elements and functionalities.
- Identify reliable Playwright locators.
- Document actual behavior and observed results.
- Capture screenshots of identified issues.
- Identify missing, incorrect, or inconsistent data.
- Report blocked or unverified functionalities.
- Avoid unauthorized data-modifying actions.
- Focus on desktop testing only.
- Do not invent API endpoints or expected results.
- Do not modify application source code.
- Do not create automation scripts yet.

## 4. Expected Output

Provide the following:

- Complete dashboard exploration report.
- List of explored elements and functionalities.
- Identified Playwright locators.
- API request and response findings.
- Dashboard data validation results.
- Identified bugs and issues.
- Screenshot evidence.
- Recommended automation test cases.
- Blocked or unverified functionalities.

Save the exploration report under `projects/<project>/exploration/` and screenshots under `projects/<project>/screen_shots/`.

Present the exploration results and wait for my approval before proceeding with test planning and automation script development.
