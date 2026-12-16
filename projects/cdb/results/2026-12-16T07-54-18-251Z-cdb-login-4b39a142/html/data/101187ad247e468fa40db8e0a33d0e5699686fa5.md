# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-13 no-JavaScript credential exposure >> synthetic credentials must not appear in URL query
- Location: tests/cdb/login/login.spec.ts:285:3

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh --inspector-pipe --headless --no-startup-window
<launched> pid=42525
[pid=42525][err] /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh: line 8: 42532 Abort trap: 6           DYLD_FRAMEWORK_PATH="$DYLIB_PATH" DYLD_LIBRARY_PATH="$DYLIB_PATH" "$PLAYWRIGHT" "$@"
Call log:
  - <launching> /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh --inspector-pipe --headless --no-startup-window
  - <launched> pid=42525
  - [pid=42525][err] /Users/jomarcerrado/Library/Caches/ms-playwright/webkit-2405/pw_run.sh: line 8: 42532 Abort trap: 6           DYLD_FRAMEWORK_PATH="$DYLIB_PATH" DYLD_LIBRARY_PATH="$DYLIB_PATH" "$PLAYWRIGHT" "$@"
  - [pid=42525] <gracefully close start>
  - [pid=42525] <kill>
  - [pid=42525] <will force kill>
  - [pid=42525] exception while trying to kill process: Error: kill ESRCH
  - [pid=42525] <process did exit: exitCode=134, signal=null>
  - [pid=42525] starting temporary directories cleanup
  - [pid=42525] finished temporary directories cleanup
  - [pid=42525] <gracefully close end>

```