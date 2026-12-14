const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const [project, feature, ...options] = process.argv.slice(2);

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project || '')
  || !/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/.test(feature || '')) {
  fail('Usage: playwright-command.cjs <project> <feature> [Playwright options]');
}
const directory = path.join(root, 'projects', project);
const config = path.join(directory, 'playwright.config.ts');
const relativeFile = `${feature}.spec.ts`;
if (!fs.existsSync(config)) fail(`Missing configuration for project ${project}.`);
if (!fs.existsSync(path.join(directory, 'tests', relativeFile))) fail(`Missing test script for ${project}/${feature}.`);

// Forward Playwright options unchanged, except overrides that violate scoping.
if (options.some(option => /^(?:--config|--output|--test-list|--test-list-invert)(?:=|$)/.test(option)
  || /^-[co]/.test(option))) {
  fail('Configuration, test-list, and output overrides are not supported: this command must retain its script and project destinations.');
}
const prefix = project.toUpperCase().replace(/-/g, '_');
const env = {
  ...process.env,
  [`${prefix}_TEST_FEATURE`]: feature.replace(/\//g, '-'),
  [`${prefix}_TEST_FILE`]: relativeFile,
};
const override = env[`${prefix}_TEST_RUN_ID`] || (project === 'sca' ? env.SCA_LOGIN_RUN_ID : undefined);
if (override && (!/^\d{8}-\d{6}-[a-z0-9]+(?:-[a-z0-9]+)*-[a-f0-9]{8}$/.test(override)
  || fs.existsSync(path.join(directory, 'test-results', override))
  || fs.existsSync(path.join(directory, 'reports', override)))) {
  fail('Run ID override is invalid or already used; remove the override for a fresh run.');
}
const browserSelection = options.some(option => /^--project(?:=|$)/.test(option))
  ? [] : ['--project=chromium'];
const result = spawnSync(process.execPath, [
  require.resolve('@playwright/test/cli'), 'test', `--config=${config}`, ...browserSelection, ...options,
], { cwd: root, env, stdio: 'inherit' });
if (result.error) fail('Unable to start the Playwright CLI.');
process.exit(result.status ?? 1);
