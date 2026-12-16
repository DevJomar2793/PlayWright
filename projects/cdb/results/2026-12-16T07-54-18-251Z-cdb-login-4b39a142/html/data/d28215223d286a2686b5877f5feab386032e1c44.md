# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-03 configured credentials open dashboard
- Location: tests/cdb/login/login.spec.ts:167:1

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh --inspector-pipe --headless --no-startup-window
<launched> pid=42426
[pid=42426][err] /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh: line 8: 42433 Abort trap: 6           DYLD_FRAMEWORK_PATH="$DYLIB_PATH" DYLD_LIBRARY_PATH="$DYLIB_PATH" "$PLAYWRIGHT" "$@"
Call log:
  - <launching> /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh --inspector-pipe --headless --no-startup-window
  - <launched> pid=42426
  - [pid=42426][err] /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh: line 8: 42433 Abort trap: 6           DYLD_FRAMEWORK_PATH="$DYLIB_PATH" DYLD_LIBRARY_PATH="$DYLIB_PATH" "$PLAYWRIGHT" "$@"
  - [pid=42426] <gracefully close start>
  - [pid=42426] <kill>
  - [pid=42426] <will force kill>
  - [pid=42426] exception while trying to kill process: Error: kill ESRCH
  - [pid=42426] <process did exit: exitCode=134, signal=null>
  - [pid=42426] starting temporary directories cleanup
  - [pid=42426] finished temporary directories cleanup
  - [pid=42426] <gracefully close end>

```