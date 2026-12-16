# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-05 incorrect email is rejected
- Location: tests/cdb/login/login.spec.ts:187:1

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh --inspector-pipe --headless --no-startup-window
<launched> pid=42445
[pid=42445][err] /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh: line 8: 42452 Abort trap: 6           DYLD_FRAMEWORK_PATH="$DYLIB_PATH" DYLD_LIBRARY_PATH="$DYLIB_PATH" "$PLAYWRIGHT" "$@"
Call log:
  - <launching> /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh --inspector-pipe --headless --no-startup-window
  - <launched> pid=42445
  - [pid=42445][err] /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh: line 8: 42452 Abort trap: 6           DYLD_FRAMEWORK_PATH="$DYLIB_PATH" DYLD_LIBRARY_PATH="$DYLIB_PATH" "$PLAYWRIGHT" "$@"
  - [pid=42445] <gracefully close start>
  - [pid=42445] <kill>
  - [pid=42445] <will force kill>
  - [pid=42445] exception while trying to kill process: Error: kill ESRCH
  - [pid=42445] <process did exit: exitCode=134, signal=null>
  - [pid=42445] starting temporary directories cleanup
  - [pid=42445] finished temporary directories cleanup
  - [pid=42445] <gracefully close end>

```