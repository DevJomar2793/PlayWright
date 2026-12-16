# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-11 home links preserve signed-out state
- Location: tests/cdb/login/login.spec.ts:244:1

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> /Users/jomarcerrado/Library/Caches/ms-playwright/firefox-1586/firefox/Nightly.app/Contents/MacOS/firefox -no-remote -headless -profile /var/folders/52/3wnv6f9d3hx669wwb_09tccm0000gn/T/playwright_firefoxdev_profile-sq3WXe -juggler-pipe -silent
<launched> pid=42391
[pid=42391][err] *** You are running in headless mode.
[pid=42391] <process did exit: exitCode=null, signal=SIGABRT>
[pid=42391] starting temporary directories cleanup
Call log:
  - <launching> /Users/jomarcerrado/Library/Caches/ms-playwright/firefox-1586/firefox/Nightly.app/Contents/MacOS/firefox -no-remote -headless -profile /var/folders/52/3wnv6f9d3hx669wwb_09tccm0000gn/T/playwright_firefoxdev_profile-sq3WXe -juggler-pipe -silent
  - <launched> pid=42391
  - [pid=42391][err] *** You are running in headless mode.
  - [pid=42391] <process did exit: exitCode=null, signal=SIGABRT>
  - [pid=42391] starting temporary directories cleanup
  - [pid=42391] <gracefully close start>
  - [pid=42391] <kill>
  - [pid=42391] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=42391] finished temporary directories cleanup
  - [pid=42391] <gracefully close end>

```