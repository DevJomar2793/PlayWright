const { randomUUID } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const runId = randomUUID();
const cli = require.resolve('@playwright/test/cli');
const config = path.join(__dirname, 'playwright.config.ts');
const result = spawnSync(process.execPath, [cli, 'test', `--config=${config}`, ...process.argv.slice(2)], {
  stdio: 'inherit',
  // Playwright's automatic Copy prompt snapshot can contain company names.
  env: { ...process.env, CDB_COMPANIES_RUN_ID: runId, PLAYWRIGHT_NO_COPY_PROMPT: '1' },
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
