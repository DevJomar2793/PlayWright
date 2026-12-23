import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(__dirname, '../../../.env'), quiet: true });

const runId = process.env.CDB_COMPANIES_RUN_ID;
if (!runId || !/^[0-9a-f-]{36}$/i.test(runId))
  throw new Error('Blocked: run Companies through npm run test:cdb-companies for a shared run ID');
const authStatePath = path.resolve('test-results', `cdb-companies-auth-${runId}.json`);

export default defineConfig({
  testDir: __dirname,
  testMatch: '*.spec.ts',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  forbidOnly: !!process.env.CI,
  grepInvert: /@write/,
  metadata: { runId, authStatePath },
  globalSetup: require.resolve('../attendees/read-only.setup'),
  globalTeardown: require.resolve('../attendees/read-only.teardown'),
  outputDir: path.resolve('test-results', `cdb-companies-${runId}`),
  reporter: [['list'], ['html', { outputFolder: path.resolve('test-results/html-report'), open: 'never' }]],
  use: {
    baseURL: process.env.CDB_BASE_URL,
    storageState: authStatePath,
    // Company names and logo files may identify customers.
    trace: 'off',
    screenshot: 'off',
    video: 'off',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', viewport: { width: 1440, height: 900 } } },
    { name: 'chrome', use: { browserName: 'chromium', channel: 'chrome', viewport: { width: 1440, height: 900 } } },
    { name: 'edge', use: { browserName: 'chromium', channel: 'msedge', viewport: { width: 1440, height: 900 } } },
    { name: 'firefox', use: { browserName: 'firefox', viewport: { width: 1440, height: 900 } } },
    { name: 'webkit', use: { browserName: 'webkit', viewport: { width: 1440, height: 900 } } },
  ],
});
