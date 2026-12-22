import { defineConfig } from "@playwright/test";
import shared from "../../../playwright.config";
import path from "node:path";
import { randomUUID } from "node:crypto";

// Generate once in the runner and pass through config metadata to every worker.
const run = `${new Date().toISOString().replace(/[:.]/g, "-")}-${randomUUID()}-cdb-attendees`;
process.env.CDB_ATTENDEES_RUN_ID = run;
console.log(`CDB Attendees run ID: ${run}`);
// Routine local runs include ATT-13-04. ATT-12 remains available as a separate
// standing-authorized local selection so the two write budgets never overlap.
const att12Only = process.env.CDB_ATTENDEES_WRITE_CASE === "att12";
const att13Local = !process.env.CI && !att12Only;
const chromiumWriteFilter = process.env.CI
  ? /@write/
  : att12Only
    ? /^(?!.*CDB-ATT-12 Save success and actual API @write).*@write/
    : /^(?!.*CDB-ATT-13-04).*@write/;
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
      grepInvert: chromiumWriteFilter,
      use: { browserName: "chromium", viewport: { width: 1440, height: 900 } },
    },
    {
      name: "chrome",
      grepInvert: /@write/,
      use: {
        browserName: "chromium",
        channel: "chrome",
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "edge",
      grepInvert: /@write/,
      use: {
        browserName: "chromium",
        channel: "msedge",
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "firefox",
      grepInvert: /@write/,
      use: { browserName: "firefox", viewport: { width: 1440, height: 900 } },
    },
    {
      name: "webkit",
      grepInvert: /@write/,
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
    trace: att13Local ? "off" : "retain-on-failure",
    video: att13Local ? "off" : "retain-on-failure",
    screenshot: att13Local ? "off" : "only-on-failure",
    navigationTimeout: 30_000,
  },
});
// Importing the shared config loads the repository's environment file quietly.
void shared;
