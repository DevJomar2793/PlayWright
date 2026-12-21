import { defineConfig } from "@playwright/test";
import shared from "../../../playwright.config";
import path from "node:path";

// Prevent automatic failure snapshots from retaining live contact text.
process.env.PLAYWRIGHT_NO_COPY_PROMPT = "1";
const run =
  (process.env.CDB_ATTENDEES_RUN_ID ||= `${new Date().toISOString().replace(/[:.]/g, "-")}-cdb-attendees`);
const writeEnabled =
  !process.env.CI &&
  process.env.CDB_ATT12_WRITE_AUTH === `approve:${run}` &&
  process.env.CDB_ATT12_WRITE_BUDGET === "1";
export default defineConfig({
  testDir: __dirname,
  testMatch: "attendees.spec.ts",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  grepInvert: writeEnabled ? undefined : /@write/,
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
    [
      "json",
      { outputFile: path.resolve("projects/cdb/results", run, "results.json") },
    ],
  ],
  use: {
    baseURL: process.env.CDB_BASE_URL,
    trace: "off",
    video: "off",
    screenshot: "off",
    navigationTimeout: 30_000,
  },
});
// Importing the shared config loads the repository's environment file quietly.
void shared;
