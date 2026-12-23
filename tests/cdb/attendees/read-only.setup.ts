import { chromium, expect, type FullConfig } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const approvedOrigin = 'https://cdb.dev.ckt.ph';

export default async function globalSetup(config: FullConfig) {
  const baseURL = process.env.CDB_BASE_URL;
  if (!baseURL || new URL(baseURL).origin !== approvedOrigin || new URL(baseURL).pathname !== '/')
    throw new Error('Blocked: CDB_BASE_URL must be the approved CDB Staging root');
  if (!process.env.CDB_USERNAME || !process.env.CDB_PASSWORD)
    throw new Error('Blocked: CDB_USERNAME and CDB_PASSWORD are required');
  if (process.env.CDB_AUTH_POST_BUDGET !== '1')
    throw new Error('Blocked: set CDB_AUTH_POST_BUDGET=1 only for an approved one-login execution');

  const statePath = String(config.metadata.authStatePath);
  mkdirSync(path.dirname(statePath), { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({ baseURL });
  let loginPosts = 0;
  let blockedWrites = 0;
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method())) return route.continue();
    if (request.method() === 'POST' && url.origin === approvedOrigin &&
      url.pathname === '/api/session/login' && loginPosts++ === 0)
      return route.continue();
    blockedWrites++;
    return route.abort('blockedbyclient');
  });
  try {
    const page = await context.newPage();
    await page.goto('/login');
    await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.CDB_USERNAME);
    await page.getByRole('textbox', { name: 'Password' }).fill(process.env.CDB_PASSWORD);
    const pending = page.waitForResponse(response => {
      const url = new URL(response.url());
      return url.origin === approvedOrigin && url.pathname === '/api/session/login' &&
        response.request().method() === 'POST';
    });
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    expect((await pending).status(), 'Actual login response').toBe(200);
    await expect.poll(() => page.url() === `${approvedOrigin}/dashboard`).toBe(true);
    expect(loginPosts, 'Exactly one login POST transmitted').toBe(1);
    expect(blockedWrites, 'No unauthorized write attempted during login').toBe(0);
    await context.storageState({ path: statePath });
  } finally {
    await browser.close();
  }
}
