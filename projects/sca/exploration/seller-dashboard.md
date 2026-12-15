Act as a Junior QA Engineer using Playwright MCP.

Explore the Seller Dashboard page of ScrapCATapp (SCA).

### Navigation Process

1. Log in using valid credentials.
2. Click the Seller account.
3. Navigate to the Seller Dashboard page.

### Exploration Scope

Explore and validate all elements within the Seller Dashboard page:

- **Text:** Check labels, headings, spelling, readability, and displayed information.
- **Links:** Verify visibility, clickability, and correct destinations without exploring destination pages.
- **Buttons:** Check visibility, enabled/disabled states, and functionality.
- **Popups:** Verify opening, closing, displayed content, and available actions.
- **Tables:** Check column headers, displayed data, alignment, sorting, pagination, and empty states, if available.
- **Mobile Responsive:** Check the layout on desktop, tablet, and mobile viewports. Identify overlapping elements, clipped content, horizontal overflow, and alignment issues.
- **API Response:** Monitor API requests triggered by the Dashboard. Check HTTP status codes, response data, failed requests, and consistency between API responses and displayed data.
- **UI Layout:** Check spacing, alignment, visibility, and consistency of all Dashboard elements.

### Important Instructions

- Explore only the Seller Dashboard page.
- Login and Seller account selection are navigation prerequisites only.
- Do not explore other pages, modules, or features outside the Dashboard.
- Do not perform destructive actions or modify existing data.
- Capture screenshots of identified issues.
- Document actual observations without making assumptions.
- Do not generate or execute automation test scripts yet.
- Follow the existing AGENTS.md instructions.

### Expected Output

Generate an exploration report containing:

- Explored elements and their behavior.
- Identified issues and observations.
- API request and response findings.
- Mobile responsiveness findings.
- Recommended test scenarios.

Save the exploration report to:
`projects/sca/exploration/seller-dashboard-exploration.md`

Save screenshots to:
`projects/sca/screen_shots/`
