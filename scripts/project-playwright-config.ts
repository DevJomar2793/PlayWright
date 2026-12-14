import { defineConfig } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import * as path from 'node:path';
import rootConfig from '../playwright.config';

// Importing the root config loads .env through dotenv before variables are read.
export function createProjectConfig(project: string, directory: string) {
  const prefix = project.toUpperCase().replace(/-/g, '_');
  const feature = process.env[`${prefix}_TEST_FEATURE`] || 'suite';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(feature)) {
    throw new Error(`Invalid ${prefix}_TEST_FEATURE format.`);
  }
  const selectedFile = process.env[`${prefix}_TEST_FILE`];
  if (selectedFile && !/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*\.spec\.ts$/.test(selectedFile)) {
    throw new Error(`Invalid ${prefix}_TEST_FILE format.`);
  }
  const exactFile = selectedFile
    ? new RegExp(`^${path.resolve(directory, 'tests', selectedFile).replace(/\\/g, '/').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`)
    : undefined;

  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').replace(/\.\d{3}Z$/, '');
  const legacyRunId = project === 'sca' ? process.env.SCA_LOGIN_RUN_ID : undefined;
  const runId = process.env[`${prefix}_TEST_RUN_ID`] ?? legacyRunId
    ?? `${stamp}-${feature}-${randomUUID().slice(0, 8)}`;
  if (!/^\d{8}-\d{6}-[a-z0-9]+(?:-[a-z0-9]+)*-[a-f0-9]{8}$/.test(runId)) {
    throw new Error(`Invalid ${prefix}_TEST_RUN_ID format.`);
  }
  process.env[`${prefix}_TEST_RUN_ID`] = runId;

  return defineConfig({
    ...rootConfig,
    testDir: path.resolve(directory, 'tests'),
    testMatch: exactFile ?? '**/*.spec.ts',
    fullyParallel: false,
    workers: 1,
    retries: 0,
    outputDir: path.resolve(directory, 'test-results', runId),
    reporter: [
      ['list'],
      ['html', { outputFolder: path.resolve(directory, 'reports', runId, 'html'), open: 'never' }],
      ['json', { outputFile: path.resolve(directory, 'test-results', runId, 'results.json') }],
    ],
    use: {
      ...rootConfig.use,
      baseURL: process.env[`${prefix}_BASE_URL`]?.trim() || undefined,
      trace: 'off',
      screenshot: 'off',
      video: 'off',
    },
    projects: process.env.QA_DESKTOP_ONLY === '1'
      ? rootConfig.projects?.filter(browser => !browser.name?.startsWith('mobile-'))
      : rootConfig.projects,
  });
}
