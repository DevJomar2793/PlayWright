import { defineConfig } from "@playwright/test";
import shared from "../../../playwright.config";
import path from "node:path";
import { randomUUID } from "node:crypto";

// Playwright imports this config in both the runner and workers. Generate only
// in the runner; workers inherit its ID through the process environment.
const inheritedRun = process.env.TEST_WORKER_INDEX !== undefined
  ? process.env.CDB_ATTENDEES_RUN_ID
  : undefined;
const run = inheritedRun || `${new Date().toISOString().replace(/[:.]/g, "-")}-${randomUUID()}-cdb-attendees`;
process.env.CDB_ATTENDEES_RUN_ID = run;
if (process.env.TEST_WORKER_INDEX === undefined) console.log(`CDB Attendees run ID: ${run}`);
// Every local project discovers the same cases. Each can prepare its own QA
// record when the shared write ledger has remaining authorization.
const localWriteRun = !process.env.CI;
export default defineConfig({
  metadata: { attendeesRunId: run },
  testDir: __dirname,
  testMatch: "attendees.spec.ts",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  grepInvert: process.env.CI ? /@write/ : undefined,
  maxFailures: 1,
  forbidOnly: !!process.env.CI,
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium", viewport: { width: 1440, height: 900 } },
    },
    {
      name: "chrome",
      use: {
        browserName: "chromium",
        channel: "chrome",
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "edge",
      use: {
        browserName: "chromium",
        channel: "msedge",
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "firefox",
      use: { browserName: "firefox", viewport: { width: 1440, height: 900 } },
    },
    {
      name: "webkit",
      use: { browserName: "webkit", viewport: { width: 1440, height: 900 } },
    },
  ],
  outputDir: path.resolve("test-results", run),
  reporter: [
    ["list"],
    ["html", { outputFolder: path.resolve("test-results/html-report"), open: "never" }],
  ],
  use: {
    baseURL: process.env.CDB_BASE_URL,
    // ATT-13 API runs authenticate with credentials; keep only sanitized metadata.
    trace: localWriteRun ? "off" : "retain-on-failure",
    video: localWriteRun ? "off" : "retain-on-failure",
    screenshot: localWriteRun ? "off" : "only-on-failure",
    navigationTimeout: 30_000,
  },
});
// Importing the shared config loads the repository's environment file quietly.
void shared;
