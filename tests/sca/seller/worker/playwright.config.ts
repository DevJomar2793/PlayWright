import { defineConfig } from '@playwright/test';
import { randomBytes, randomUUID } from 'node:crypto';
import path from 'node:path';
import root from '../../../../playwright.config';

const explicitProjects = process.env.SCA_WORKER_EXPLICIT_PROJECTS === '1'
  || process.argv.some(arg => /^--project(?:=|$)/.test(arg));
process.env.SCA_WORKER_EXPLICIT_PROJECTS = explicitProjects ? '1' : '0';

const runId = process.env.SCA_WORKER_RUN_ID
  ?? `${new Date().toISOString().replace(/[:.]/g, '-')}-worker-${randomUUID().slice(0, 8)}`;
if (!/^[a-zA-Z0-9-]+$/.test(runId)) throw new Error('Invalid SCA_WORKER_RUN_ID.');
process.env.SCA_WORKER_RUN_ID = runId;

const suppliedSeed = process.env.SCA_WORKER_SEED?.trim();
if (suppliedSeed && !/^\d{1,10}$/.test(suppliedSeed))
  throw new Error('SCA_WORKER_SEED must be an unsigned 32-bit integer.');
const seed = suppliedSeed ? Number(suppliedSeed) : randomBytes(4).readUInt32BE(0);
if (!Number.isInteger(seed) || seed < 0 || seed > 0xffff_ffff)
  throw new Error('SCA_WORKER_SEED must be an unsigned 32-bit integer.');
process.env.SCA_WORKER_SEED = String(seed);

const results = path.resolve(__dirname, '../../../../projects/sca/results', runId);

export default defineConfig({
  ...root,
  testDir: __dirname,
  testMatch: /(?:^|[\\/])worker\.spec\.ts$/,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 300_000,
  outputDir: path.join(results, 'artifacts'),
  reporter: process.argv.includes('--list') ? [['list']]
    : [
      ['list'],
      ['json', { outputFile: path.join(results, 'results.json') }],
      ['html', { outputFolder: path.join(results, 'html'), open: 'never' }],
    ],
  use: {
    ...root.use,
    baseURL: process.env.SCA_BASE_URL?.trim(),
    trace: 'off',
    video: 'off',
    screenshot: 'off',
  },
  projects: explicitProjects ? root.projects
    : root.projects?.filter(project => !project.name?.startsWith('mobile-')),
});
