import { defineConfig } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import root from '../../../playwright.config';

// Workers reload this config without the CLI's --project arguments.
const explicitBrowser = process.env.SCA_INVENTORY_HELP_EXPLICIT_PROJECTS === '1'
  || process.argv.some(arg => /^--project(?:=|$)/.test(arg));
process.env.SCA_INVENTORY_HELP_EXPLICIT_PROJECTS = explicitBrowser ? '1' : '0';
const scaBaseURL = process.env.SCA_BASE_URL?.trim();
if (scaBaseURL) {
  try {
    const parsed = new URL(scaBaseURL);
    if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.host) throw new Error();
  } catch {
    throw new Error('SCA_BASE_URL must be an absolute HTTP(S) URL.');
  }
}
const runId = process.env.SCA_INVENTORY_HELP_RUN_ID
  ?? `${new Date().toISOString().replace(/[:.]/g, '-')}-inventory-help-${randomUUID().slice(0, 8)}`;
if (!/^[a-zA-Z0-9-]+$/.test(runId)) throw new Error('Invalid SCA_INVENTORY_HELP_RUN_ID.');
process.env.SCA_INVENTORY_HELP_RUN_ID = runId;

const results = path.resolve(__dirname, '../../../projects/sca/results', runId);

export default defineConfig({
  ...root,
  testDir: __dirname,
  testMatch: 'inventory-help.spec.ts',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  outputDir: path.join(results, 'artifacts'),
  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(results, 'html'), open: 'never' }],
    ['json', { outputFile: path.join(results, 'results.json') }],
  ],
  use: {
    ...root.use,
    baseURL: scaBaseURL,
    trace: 'off',
    video: 'off',
    screenshot: 'off',
  },
  projects: explicitBrowser ? root.projects
    : root.projects?.filter(project => !project.name?.startsWith('mobile-')),
});
