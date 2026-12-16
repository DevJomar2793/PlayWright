import { defineConfig } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import root from '../../../playwright.config';

const explicitBrowser = process.argv.some(arg => /^--project(?:=|$)/.test(arg));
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
    baseURL: process.env.SCA_BASE_URL?.trim(),
    trace: 'off',
    video: 'off',
    screenshot: 'off',
  },
  projects: explicitBrowser ? root.projects
    : root.projects?.filter(project => !project.name?.startsWith('mobile-')),
});
