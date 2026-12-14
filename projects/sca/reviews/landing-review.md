# SCA landing script review

- Plan: [approved landing test plan](../test-plans/landing-test-plan.md)
- Evidence: [landing exploration](../exploration/landing-exploration.md)
- Script: [landing.spec.ts](../tests/landing.spec.ts)
- Status: reviewed and awaiting QA approval before execution

## Scope and review findings

The shared root configuration now sets UI actions, navigation, and assertions to 60 seconds with a 180-second overall test budget. Non-executing discovery verified inherited action/navigation and overall test timeouts on the five desktop projects. The assertion timeout setting was inspected in the shared configuration.

The script implements LANDING-01 through LANDING-22. Repeated viewports, destinations, and device profiles are listed independently so a failure identifies the affected path. LANDING-23 remains a manual check that requires a physical iPhone and Android phone.

The review checked role and text locators against exploration, use of fresh Playwright contexts, and registration of navigation, quote, and sign-in listeners before their corresponding actions. The quote check locates the amount beside each observed metal label and accepts changing prices. Sales masking and the absence of a visible player in the library match the confirmed staging requirements. The animation check uses the native media API to verify playback and pause. Blank signup, recovery, and contact checks stay at the public entry point. Downstream end-to-end workflows have separate scope.

The suite checks `SCA_BASE_URL` before navigation and prints only a value-free reason if unavailable or unauthorized. Configuration and artifact paths remain scoped to SCA through the existing runner. Playback depends on the observed media host and a functional local browser installation. Discovery verifies registration and filtering. Runtime behavior still needs the approved run.

## Discovery evidence

- Default list: 44 tests in one file. This includes seven iPhone-profile declarations that skip at runtime on Chromium.
- All-browser smoke list: five tests in one file, one for each configured browser.
- Touch list with Chromium and WebKit: 30 declarations in one file, including 15 mismatched profile/browser combinations that skip at runtime. The applicable profiles contain eight Pixel 7 checks and seven iPhone 13 checks.

No Playwright application tests ran during script review.

## Commands at the time of this review

Use the [cross-browser review](cross-browser-review.md) for the current browser and touch project selection. The commands below document the previous setup.

```sh
npm run test:sca-landing -- --project=chromium --grep-invert 'iPhone 13'
npm run test:sca-landing -- --project=chrome --project=edge --project=firefox --project=webkit --grep @browser-smoke
npm run test:sca-landing -- --project=webkit --grep 'iPhone 13'
```

The first command includes the Chromium smoke case. Each command creates its own run-specific outputs. Record physical-device coverage separately when the devices become available.
