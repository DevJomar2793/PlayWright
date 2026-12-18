import { defineConfig } from '@playwright/test';
import shared from '../../../playwright.config';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const run = process.env.CDB_LANDING_RUN_ID ||= `${new Date().toISOString().replace(/[:.]/g, '-')}-cdb-landing-${randomUUID().slice(0, 8)}`;
const results = path.resolve('projects/cdb/results', run);

export default defineConfig({
  ...shared,
  projects: process.argv.some(arg => arg === '--project' || arg.startsWith('--project='))
    ? shared.projects : shared.projects?.filter(project => !project.name?.startsWith('mobile-')),
  testDir: __dirname,
  testMatch: /[/\\]landing\.spec\.ts$/,
  retries: 0,
  outputDir: path.join(results, 'artifacts'),
  reporter: [['list'], ['json', { outputFile: path.join(results, 'results.json') }]],
  use: { ...shared.use, baseURL: process.env.CDB_BASE_URL, trace: 'off', video: 'off', screenshot: 'off' },
});
