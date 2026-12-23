import type { FullConfig } from '@playwright/test';
import { rmSync } from 'node:fs';

export default async function globalTeardown(config: FullConfig) {
  const statePath = config.metadata.authStatePath;
  if (typeof statePath === 'string') rmSync(statePath, { force: true });
}
