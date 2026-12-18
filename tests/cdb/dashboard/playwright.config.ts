import { defineConfig } from '@playwright/test';
import shared from '../../../playwright.config';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const run = process.env.CDB_DASHBOARD_RUN_ID ||= `${new Date().toISOString().replace(/[:.]/g, '-')}-cdb-dashboard-${randomUUID().slice(0, 8)}`;
export default defineConfig({
  ...shared,
  projects: process.argv.some(arg => arg === '--project' || arg.startsWith('--project='))
    ? shared.projects : shared.projects?.filter(project => !project.name?.startsWith('mobile-')),
  testDir: __dirname,
  testMatch: /[/\\]dashboard\.spec\.ts$/,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  outputDir: path.resolve('projects/cdb/results', run, 'artifacts'),
  reporter: [['list'], ['json', { outputFile: path.resolve('projects/cdb/results', run, 'results.json') }]],
  use: { ...shared.use, baseURL: process.env.CDB_BASE_URL, trace: 'off', video: 'off', screenshot: 'off' },
});
