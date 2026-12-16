# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-07 email is required
- Location: tests/cdb/login/login.spec.ts:196:1

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> /Users/jomarcerrado/Library/Caches/ms-playwright/firefox-1586/firefox/Nightly.app/Contents/MacOS/firefox -no-remote -headless -profile /var/folders/52/3wnv6f9d3hx669wwb_09tccm0000gn/T/playwright_firefoxdev_profile-7jMueE -juggler-pipe -silent
<launched> pid=42383
[pid=42383][err] *** You are running in headless mode.
[pid=42383] <process did exit: exitCode=null, signal=SIGABRT>
[pid=42383] starting temporary directories cleanup
Call log:
  - <launching> /Users/jomarcerrado/Library/Caches/ms-playwright/firefox-1586/firefox/Nightly.app/Contents/MacOS/firefox -no-remote -headless -profile /var/folders/52/3wnv6f9d3hx669wwb_09tccm0000gn/T/playwright_firefoxdev_profile-7jMueE -juggler-pipe -silent
  - <launched> pid=42383
  - [pid=42383][err] *** You are running in headless mode.
  - [pid=42383] <process did exit: exitCode=null, signal=SIGABRT>
  - [pid=42383] starting temporary directories cleanup
  - [pid=42383] <gracefully close start>
  - [pid=42383] <kill>
  - [pid=42383] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=42383] finished temporary directories cleanup
  - [pid=42383] <gracefully close end>

```