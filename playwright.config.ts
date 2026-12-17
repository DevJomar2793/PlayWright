import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'node:path';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
dotenv.config({ path: path.resolve(__dirname, '.env'), quiet: true });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // Allow successive navigation, action, and assertion waits within one test.
  timeout: 180_000,
  expect: { timeout: 60_000 },
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'list',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    actionTimeout: 60_000,
    navigationTimeout: 60_000,
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Desktop projects exclude mobile coverage before test execution. */
  projects: [
    {
      name: 'chromium',
      grepInvert: /@mobile\b/,
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'chrome',
      grepInvert: /@mobile\b/,
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },

    {
      name: 'edge',
      grepInvert: /@mobile\b/,
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },

    {
      name: 'firefox',
      grepInvert: /@mobile\b/,
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      grepInvert: /@mobile\b/,
      // macOS WebKit uses Option+Tab to reach links and buttons.
      metadata: { tabToAllControls: process.platform === 'darwin' ? 'Alt+Tab' : 'Tab' },
      use: { ...devices['Desktop Safari'] },
    },

    {
      name: 'mobile-pixel-7',
      grep: /@mobile\b/,
      use: { ...devices['Pixel 7'] },
    },
    {
      name: 'mobile-iphone-13',
      grep: /@mobile\b/,
      // CDP touch gestures are available only in Chromium.
      grepInvert: /@cdp-touch\b/,
      use: { ...devices['iPhone 13'] },
    },

  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
