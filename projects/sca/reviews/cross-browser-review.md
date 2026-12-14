# SCA cross-browser configuration review

The desktop projects share the same SCA login and eligible landing tests. The landing spec no longer skips desktop cases based on browser name. The root configuration selects mobile viewport and touch cases by tag, and only the Pixel 7 Chromium project selects the CDP swipe check. The WebKit iPhone project uses Playwright's touch support for taps and form focus.

The existing npm commands still select one feature file. Without a browser selection the runner loads all five desktop projects. Explicit selections are forwarded unchanged. Application-specific base URLs and report destinations are still resolved by the shared project configuration. The preserved URL guards identify a blocked test environment if it is missing or unauthorized.

Discovery listed 60 login cases across five desktop browsers by default, 27 landing cases for Edge, 54 landing cases for Chrome and Edge together, 135 landing cases across all five desktop browsers, and 19 mobile landing cases across both explicit profiles. An Edge discovery filtered to a mobile-only case found zero tests. The CDB configuration recognized Edge and found zero CDB specs.

Physical-device testing and authenticated login remain separate blocked coverage from their existing plans. Review coverage here is limited to the browser-selection change and its validation.

Use `npm run test:sca-login` or `npm run test:sca-landing` to run all applicable desktop cases. To run a subset of desktop browsers, append `-- --project=chrome --project=edge`. For landing mobile coverage, append `-- --project=mobile-pixel-7 --project=mobile-iphone-13` to the landing command.

The initial desktop run exposed a keyboard traversal difference and an ambiguous archive locator. A local macOS WebKit check showed that plain Tab stayed on the form inputs, while Option+Tab reached the links and buttons. Configuration supplies that shortcut through project metadata. The test keeps its focus and activation assertions. The archive check selects the named marketing button instead of matching every visible link to the same path.
