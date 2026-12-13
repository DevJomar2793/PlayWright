# CDB npm test commands review

- Project: CDB
- Date: 2026-12-14 (Asia/Manila)
- Scope: migrate npm registration to one command per existing automation script.
- Authorization: user requested `test:<project>-<feature>` naming.

CDB has a project-specific configuration and standard folders, but no `.spec.ts` scripts. Therefore no CDB npm test command is registered. The former generated suite, headed, debug, and report aliases were removed. No placeholder automation was created.

When a real `projects/cdb/tests/login.spec.ts` is created, run `npm run sync:test-commands` in the same change to register `test:cdb-login`. Other CDB scripts follow the same one-command convention. Options are passed through npm's `--`; no separate mode or browser commands are generated.

The generator's future CDB feature registration was verified in temporary isolated fixtures; no actual CDB application tests were created or executed. Shared infrastructure retains CDB-prefixed configuration and separate CDB results/report destinations. Existing project configuration and application evidence remain unchanged.

No CDB HTML execution report exists. If one is generated after approved execution, view it directly with `npx playwright show-report projects/cdb/reports/<run-id>/html`.
