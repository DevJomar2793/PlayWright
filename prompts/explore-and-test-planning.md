### Feature Exploration and Test Planning

Act as a Junior QA Engineer and strictly follow `AGENTS.md`.

**Target URL:** https://cdb.dev.ckt.ph/

**Codegen Reference:** None. Replace with the actual file path when available.

Use Playwright MCP to navigate to the provided URL and explore the specified feature based on the available requirements and recorded Codegen process.

- Identify UI elements, functionality, navigation, and validation rules.
- Inventory images and logos. Check resource loading, visibility, proportions, clipping, and accessible text at relevant desktop and mobile viewport sizes.
- Inventory videos and embedded media. When present, check loading, playback, pause/resume, seeking, volume/mute, fullscreen, available controls, and relevant request errors. Record controls that cannot be verified and explicitly confirm when no media is present.
- Verify API requests, HTTP status codes, response bodies, and UI feedback.
- Distinguish observed behavior from confirmed requirements when defining expected results. Identify potential defects and missing test coverage without treating existing behavior as proof of correctness.
- Automatically generate test data where applicable.
- Follow the approved API testing and database safety standards.
- Obtain authorization before data-changing submissions. Use only the authorized test environment and approved data; database validation requires authorized access and confirmed field mapping.
- Capture screenshots and supporting evidence.
- Generate an exploration report and comprehensive test plan using the designated project folder structure.

Save exploration findings in `projects/cdb/exploration/`, the test plan in `projects/cdb/plan/`, and screenshots in a unique run subfolder under `projects/cdb/screen_shots/`. Save any generated request evidence or supporting results in `projects/cdb/results/<run-id>/`. Keep credentials, tokens, and sensitive information out of all evidence.

Include positive, negative, boundary, UI, functional, responsive, and API scenarios where applicable. Keep test cases in ID order with a separate spaced section for each case, its priority, steps, test data, expected result, dependencies, and blockers. Mark expectations that need confirmation explicitly.

If no Codegen reference is provided, use Playwright MCP to explore the feature directly.

Do not assume unconfirmed business requirements. Document any limitations or blockers.

Do not generate or execute automation scripts until the test plan is reviewed and approved.
