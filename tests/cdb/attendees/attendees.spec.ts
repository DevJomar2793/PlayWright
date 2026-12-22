import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { resolve } from "node:path";

const origin = "https://cdb.dev.ckt.ph";
const seed = "qa-no-match-20261221-approved";
let authenticated: BrowserContext;
let writeAttempts = 0;

type Contact = Record<
  | "id"
  | "first_name"
  | "last_name"
  | "email"
  | "company"
  | "city"
  | "state"
  | "country",
  string
> & { tradeshows: string[] };
// Set only after ATT-12 verifies its newly created record by returned API ID.
// Worker-local state never authorizes an arbitrary @test.com contact.
let verifiedQaContact: Contact | undefined;
type SearchField =
  | "first_name"
  | "last_name"
  | "name"
  | "email"
  | "company"
  | "city"
  | "state"
  | "country"
  | "tradeshows";
const searchFields: SearchField[] = [
  "first_name",
  "last_name",
  "name",
  "email",
  "company",
  "city",
  "state",
  "country",
  "tradeshows",
];

function fieldText(contact: Contact, field: SearchField) {
  const value = contact[field as keyof Contact];
  return Array.isArray(value) ? value.join(" ") : String(value || "");
}

function expectedSearch(contacts: Contact[], query: string) {
  const term = query.trim().toLowerCase();
  return contacts.filter((contact) =>
    searchFields.some((field) =>
      fieldText(contact, field).toLowerCase().includes(term),
    ),
  );
}

function fieldGroup(field: SearchField) {
  if (["first_name", "last_name", "name"].includes(field)) return "name";
  if (["city", "state", "country"].includes(field)) return "location";
  return field;
}

function discriminatingFixture(contacts: Contact[], field: SearchField) {
  for (const contact of contacts) {
    const candidates =
      field === "tradeshows" ? contact.tradeshows : [fieldText(contact, field)];
    for (const raw of candidates) {
      const term = raw.trim().toLowerCase();
      if (!term || !/[a-z]/i.test(term)) continue;
      const isolated = contacts.some(
        (record) =>
          fieldText(record, field).toLowerCase().includes(term) &&
          searchFields
            .filter((other) => fieldGroup(other) !== fieldGroup(field))
            .every(
              (other) => !fieldText(record, other).toLowerCase().includes(term),
            ),
      );
      if (isolated) return { contact, value: raw.trim() };
    }
  }
  return null;
}

function normalized(value: string) {
  return ["—", "–", "-"].includes(value.trim()) ? "" : value.trim();
}

function contactKey(contact: Contact) {
  return JSON.stringify(
    [
      contact.first_name,
      contact.last_name,
      contact.email,
      contact.company,
      contact.city,
      contact.state,
      [...contact.tradeshows].sort(),
      contact.country,
    ].map((value) => (Array.isArray(value) ? value : normalized(value || ""))),
  );
}

async function visibleContactKeys(page: Page) {
  const rows = await page.locator("tbody tr").evaluateAll((elements) =>
    elements
      .filter((row) => row.querySelectorAll("td").length === 9)
      .map((row) => {
        const cells = [...row.querySelectorAll("td")];
        return {
          fields: cells
            .slice(0, 8)
            .map((cell) => (cell as HTMLElement).innerText.trim()),
          first: cells[0].querySelector("strong")?.textContent?.trim() || "",
          tradeshows: [...cells[6].querySelectorAll(":scope > div > span")].map(
            (el) => el.textContent?.trim() || "",
          ),
        };
      }),
  );
  return rows.map((row) =>
    JSON.stringify(
      [
        row.first,
        row.fields[1],
        row.fields[2],
        row.fields[3],
        row.fields[4],
        row.fields[5],
        row.tradeshows.sort(),
        row.fields[7],
      ].map((value) => (Array.isArray(value) ? value : normalized(value))),
    ),
  );
}

async function collectAllContactKeys(page: Page) {
  const result: string[] = [];
  for (let pageIndex = 0; pageIndex < 100; pageIndex++) {
    await page.waitForFunction(() => {
      const signature = JSON.stringify([
        document.querySelector("tbody")?.textContent,
        document.querySelector('button[aria-current="page"]')?.textContent,
        (
          document.querySelector(
            'input[aria-label="Search attendees"]',
          ) as HTMLInputElement | null
        )?.value,
        (
          document.querySelector(
            'select[aria-label="Filter by tradeshow"]',
          ) as HTMLSelectElement | null
        )?.value,
      ]);
      const state = (
        window as typeof window & {
          __attendeesStable?: { signature: string; since: number };
        }
      ).__attendeesStable;
      if (!state || state.signature !== signature) {
        (
          window as typeof window & {
            __attendeesStable?: { signature: string; since: number };
          }
        ).__attendeesStable = { signature, since: performance.now() };
        return false;
      }
      return performance.now() - state.since > 250;
    });
    result.push(...(await visibleContactKeys(page)));
    const next = page.getByRole("button", { name: "Next page", exact: true });
    if (await next.isDisabled()) return result;
    const current = await page
      .locator('button[aria-current="page"]')
      .textContent();
    await next.click();
    await expect(page.locator('button[aria-current="page"]')).not.toHaveText(
      current?.trim() || "",
    );
  }
  throw new Error("Pagination exceeded the bounded 100-page safety limit");
}

async function resetSearchState(page: Page) {
  // Reload resets query, selected tradeshow and page while retaining the bounded login session.
  const { status, body } = await loaded(page);
  expect(status).toBe(200);
  for (const key of [
    "contacts",
    "total",
    "companies",
    "tags",
    "tradeshows",
    "source",
  ])
    expect(Object.hasOwn(body, key), `Contacts response includes ${key}`).toBe(
      true,
    );
  expect(
    Array.isArray(body.contacts),
    "Contacts response contains an array",
  ).toBe(true);
  expect(body.total, "Contacts total matches the source array").toBe(
    body.contacts.length,
  );
  await expect(
    page.getByRole("textbox", { name: "Search attendees" }),
  ).toHaveValue("");
  await expect(
    page.getByRole("combobox", { name: "Filter by tradeshow" }),
  ).toHaveValue("");
  await expect(page.locator('button[aria-current="page"]')).toHaveText("1");
  return body.contacts as Contact[];
}

type TradeshowOption = { value: string; label: string; selected: boolean };

async function tradeshowOptions(page: Page): Promise<TradeshowOption[]> {
  const dropdown = page.getByRole("combobox", { name: "Filter by tradeshow" });
  // The contacts response can arrive before the option list finishes rendering.
  await expect
    .poll(async () => dropdown.locator("option:enabled").count())
    .toBeGreaterThan(1);
  return dropdown.locator("option").evaluateAll((options) =>
    options
      .filter((option) => !(option as HTMLOptionElement).disabled)
      .map((option) => ({
        value: (option as HTMLOptionElement).value,
        label: option.textContent?.trim() || "",
        selected: (option as HTMLOptionElement).selected,
      })),
  );
}

async function selectTradeshow(page: Page, value: string) {
  const dropdown = page.getByRole("combobox", { name: "Filter by tradeshow" });
  await dropdown.selectOption(value);
  await expect(dropdown).toHaveValue(value);
  await expect
    .poll(() => new URL(page.url()).searchParams.get("tradeshow") || "")
    .toBe(value);
  await expect(page.locator('button[aria-current="page"]')).toHaveText("1");
}

async function expectDisplayedContacts(
  page: Page,
  expected: Contact[],
  label: string,
) {
  const displayed = await collectAllContactKeys(page);
  const source = expected.map(contactKey);
  expect(displayed.length, `${label} row count`).toBe(source.length);
  expect(
    JSON.stringify(displayed.sort()) === JSON.stringify(source.sort()),
    `${label} eight-column displayed multiset`,
  ).toBe(true);
  return displayed.length;
}

async function firstPage(page: Page) {
  for (let index = 0; index < 100; index++) {
    const previous = page.getByRole("button", {
      name: "Previous page",
      exact: true,
    });
    if (await previous.isDisabled()) return;
    const current = await page
      .locator('button[aria-current="page"]')
      .textContent();
    await previous.click();
    await expect(page.locator('button[aria-current="page"]')).not.toHaveText(
      current?.trim() || "",
    );
  }
  throw new Error("Pagination exceeded the bounded 100-page safety limit");
}

async function verifyPagination(
  page: Page,
  expected: Contact[],
  label: string,
) {
  await expect(page.locator('button[aria-current="page"]')).toHaveText("1");
  const previous = page.getByRole("button", {
    name: "Previous page",
    exact: true,
  });
  const next = page.getByRole("button", { name: "Next page", exact: true });
  await expect(previous).toBeDisabled();
  const firstRows = await visibleContactKeys(page);
  const pageSize = firstRows.length;
  test.skip(
    pageSize === 0 && expected.length > 0,
    "Blocked: populated source has no first-page rows",
  );
  const expectedPages = pageSize ? Math.ceil(expected.length / pageSize) : 1;
  const collected: string[] = [];
  const counts: number[] = [];
  for (let index = 1; index <= expectedPages; index++) {
    await page.waitForFunction(() => {
      const signature = JSON.stringify([
        document.querySelector("tbody")?.textContent,
        document.querySelector('button[aria-current="page"]')?.textContent,
      ]);
      const state = (
        window as typeof window & {
          __paginationStable?: { signature: string; since: number };
        }
      ).__paginationStable;
      if (!state || state.signature !== signature) {
        (
          window as typeof window & {
            __paginationStable?: { signature: string; since: number };
          }
        ).__paginationStable = { signature, since: performance.now() };
        return false;
      }
      return performance.now() - state.since > 250;
    });
    await expect(page.locator('button[aria-current="page"]')).toHaveText(
      String(index),
    );
    const rows = await visibleContactKeys(page);
    counts.push(rows.length);
    collected.push(...rows);
    if (index < expectedPages) {
      await expect(next).toBeEnabled();
      await next.click();
      await expect(page.locator('button[aria-current="page"]')).toHaveText(
        String(index + 1),
      );
    }
  }
  await expect(next).toBeDisabled();
  if (expectedPages > 1) {
    await expect(previous).toBeEnabled();
    expect(
      counts.slice(0, -1).every((count) => count === pageSize),
      `${label} full page sizes`,
    ).toBe(true);
    expect(counts.at(-1), `${label} last-page remainder`).toBe(
      expected.length - pageSize * (expectedPages - 1),
    );
    const lastNumber = page.getByRole("button", {
      name: `Page ${expectedPages}`,
      exact: true,
    });
    await previous.click();
    await expect(page.locator('button[aria-current="page"]')).toHaveText(
      String(expectedPages - 1),
    );
    if (await lastNumber.count()) {
      await lastNumber.click();
      await expect(page.locator('button[aria-current="page"]')).toHaveText(
        String(expectedPages),
      );
    }
    await firstPage(page);
    await expect(previous).toBeDisabled();
  }
  expectSameMultiset(collected, expected.map(contactKey), label);
  const sourceByDisplay = new Map<string, Contact[]>();
  for (const record of expected) {
    const key = contactKey(record);
    sourceByDisplay.set(key, [...(sourceByDisplay.get(key) || []), record]);
  }
  const uniqueIds = collected.flatMap((key) => {
    const matches = sourceByDisplay.get(key) || [];
    return matches.length === 1 ? [matches[0].id] : [];
  });
  expect(
    new Set(uniqueIds).size,
    `${label} uniquely mapped IDs do not repeat`,
  ).toBe(uniqueIds.length);
  test
    .info()
    .annotations.push({
      type: "sanitized pagination",
      description: `${label}; rows=${collected.length}; pages=${expectedPages}; observedPageSize=${pageSize}; lastRows=${counts.at(-1)}; uniquelyMapped=${uniqueIds.length}; ambiguous=${collected.length - uniqueIds.length}`,
    });
}

function expectSameMultiset(
  actual: string[],
  expected: string[],
  label: string,
) {
  expect(actual.length, `${label} record count`).toBe(expected.length);
  expect(
    JSON.stringify([...actual].sort()) === JSON.stringify([...expected].sort()),
    `${label} eight-column multiplicity`,
  ).toBe(true);
}

async function sortingCycle(page: Page, expected: Contact[], label: string) {
  const header = page.getByRole("columnheader", {
    name: "First name",
    exact: true,
  });
  const button = header.getByRole("button");
  await expect(header).toBeVisible();
  await expect(button).toBeVisible();
  await expect(button).toBeEnabled();
  expect(
    (await button.getAttribute("aria-label"))?.length ||
      (await button.innerText()).length,
    "Sort button has an accessible name",
  ).toBeGreaterThan(0);
  await expect(header).toHaveAttribute("aria-sort", "none");
  const original = await collectAllContactKeys(page);
  expectSameMultiset(original, expected.map(contactKey), `${label} original`);
  await firstPage(page);
  await button.click();
  await expect(header).toHaveAttribute("aria-sort", "ascending");
  if (label === "unfiltered") {
    const directory = resolve(
      "projects/cdb/screen_shots",
      process.env.CDB_ATTENDEES_RUN_ID!,
    );
    mkdirSync(directory, { recursive: true });
    await header.screenshot({
      path: resolve(directory, "att08-first-name-ascending-header.png"),
    });
  }
  const ascending = await collectAllContactKeys(page);
  expectSameMultiset(ascending, original, `${label} ascending`);
  const names = ascending.map((key) => String(JSON.parse(key)[0]));
  if (names.every((name) => /^[A-Za-z]+$/.test(name))) {
    expect(
      names.every(
        (name, index) =>
          index === 0 || names[index - 1].toLowerCase() <= name.toLowerCase(),
      ),
      `${label} ASCII first names ascend across all pages`,
    ).toBe(true);
  } else {
    test
      .info()
      .annotations.push({
        type: "blocked comparison",
        description: `${label}: full order requires unapproved locale/case/Unicode rules`,
      });
  }
  await firstPage(page);
  await button.click();
  await expect(header).toHaveAttribute("aria-sort", "none");
  const restored = await collectAllContactKeys(page);
  expect(
    JSON.stringify(restored) === JSON.stringify(original),
    `${label} original sequence restored`,
  ).toBe(true);
  const duplicates = new Map<string, number>();
  for (const key of original) {
    const name = String(JSON.parse(key)[0]);
    duplicates.set(name, (duplicates.get(name) || 0) + 1);
  }
  for (const [name, count] of duplicates) {
    if (count < 2) continue;
    expect(
      ascending.filter((key) => JSON.parse(key)[0] === name).length,
      `${label} duplicate-name group retains all records`,
    ).toBe(count);
  }
  test
    .info()
    .annotations.push({
      type: "sanitized sort result",
      description: `${label}; rows=${original.length}; duplicateGroups=${[...duplicates.values()].filter((count) => count > 1).length}; cycle=none-ascending-none`,
    });
}

async function monitorReadOnly(page: Page, action: () => Promise<void>) {
  const requests: string[] = [],
    statuses: number[] = [],
    consoleErrors: string[] = [],
    failures: string[] = [],
    navigationCancellations: string[] = [];
  const onRequest = (request: import("@playwright/test").Request) => {
    if (
      new URL(request.url()).origin === origin &&
      new URL(request.url()).pathname.startsWith("/api/")
    )
      requests.push(request.method());
  };
  const onResponse = (response: import("@playwright/test").Response) => {
    if (
      new URL(response.url()).origin === origin &&
      new URL(response.url()).pathname.startsWith("/api/")
    )
      statuses.push(response.status());
  };
  const onConsole = (message: import("@playwright/test").ConsoleMessage) => {
    if (message.type() === "error") consoleErrors.push(consoleErrorEvidence(message));
  };
  const onFailure = (request: import("@playwright/test").Request) => {
    const reason = request.failure()?.errorText || "unknown";
    const url = new URL(request.url());
    const detail = `browser=${test.info().project.name}; method=${request.method()}; ` +
      `resource=${request.resourceType()}; url=${safeConsoleText(request.url())}; ` +
      `reason=${safeConsoleText(reason)}`;
    const canceledPrefetch = request.method() === "GET" &&
      !url.pathname.startsWith("/api/") &&
      ["fetch", "script"].includes(request.resourceType()) &&
      ["NS_BINDING_ABORTED", "net::ERR_ABORTED"].includes(reason);
    if (canceledPrefetch) navigationCancellations.push(detail);
    else failures.push(detail);
  };
  page.on("request", onRequest);
  page.on("response", onResponse);
  page.on("console", onConsole);
  page.on("requestfailed", onFailure);
  try {
    await action();
    expect(
      requests.every((method) => method === "GET"),
      "Only API reads were transmitted",
    ).toBe(true);
    expect(
      statuses.every((status) => status >= 200 && status < 400),
      "API responses succeeded",
    ).toBe(true);
    if (consoleErrors.length) {
      await test.info().attach("sanitized-console-errors", {
        body: Buffer.from(JSON.stringify(consoleErrors, null, 2)),
        contentType: "application/json",
      });
    }
    expect(consoleErrors.length,
      `No console errors; browser=${test.info().project.name}; details=${JSON.stringify(consoleErrors)}`)
      .toBe(0);
    if (failures.length) {
      await test.info().attach("sanitized-network-failures", {
        body: Buffer.from(JSON.stringify(failures, null, 2)),
        contentType: "application/json",
      });
    }
    expect(failures.length,
      `No failed network requests; browser=${test.info().project.name}; details=${JSON.stringify(failures)}`)
      .toBe(0);
    if (navigationCancellations.length) {
      test.info().annotations.push({ type: "navigation cancellation", description:
        `browser=${test.info().project.name}; non-API GET prefetch/script cancellations=${navigationCancellations.length}` });
      await test.info().attach("sanitized-navigation-cancellations", {
        body: Buffer.from(JSON.stringify(navigationCancellations, null, 2)),
        contentType: "application/json",
      });
    }
    expect(writeAttempts, "No blocked write attempts").toBe(0);
  } catch (error) {
    if (consoleErrors.length) {
      await test.info().attach("sanitized-console-errors-on-failure", {
        body: Buffer.from(JSON.stringify(consoleErrors, null, 2)),
        contentType: "application/json",
      });
    }
    throw error;
  } finally {
    page.off("request", onRequest);
    page.off("response", onResponse);
    page.off("console", onConsole);
    page.off("requestfailed", onFailure);
  }
}

function safeConsoleText(value: string) {
  return value
    .replace(/https?:\/\/[^\s)"']+/gi, raw => {
      try { const url = new URL(raw); return `${url.origin}${url.pathname}`; }
      catch { return "[url redacted]"; }
    })
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+/gi, "[email redacted]")
    .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi, "[id redacted]")
    .replace(/\b(?:Bearer\s+)[A-Za-z0-9._~-]+/gi, "Bearer [redacted]")
    .replace(/\b(password|token|authorization|cookie)\s*[:=]\s*[^\s,;}]+/gi, "$1=[redacted]")
    .slice(0, 400);
}

function consoleErrorEvidence(message: import("@playwright/test").ConsoleMessage) {
  const location = message.location();
  return `browser=${test.info().project.name}; message=${safeConsoleText(message.text())}; ` +
    `source=${safeConsoleText(location.url || "unknown")}:${location.lineNumber}:${location.columnNumber}`;
}

async function boundarySearch(
  page: Page,
  contacts: Contact[],
  query: string,
  label: string,
  screenshot = false,
) {
  const input = page.getByRole("textbox", { name: "Search attendees" });
  const apiRequests: string[] = [],
    apiResponses: number[] = [],
    consoleErrors: string[] = [],
    failedRequests: string[] = [];
  const onRequest = (request: import("@playwright/test").Request) => {
    if (
      new URL(request.url()).origin === origin &&
      new URL(request.url()).pathname.startsWith("/api/")
    )
      apiRequests.push(
        `${request.method()} ${new URL(request.url()).pathname}`,
      );
  };
  const onResponse = (response: import("@playwright/test").Response) => {
    if (
      new URL(response.url()).origin === origin &&
      new URL(response.url()).pathname.startsWith("/api/")
    )
      apiResponses.push(response.status());
  };
  const onConsole = (message: import("@playwright/test").ConsoleMessage) => {
    if (message.type() === "error")
      consoleErrors.push(consoleErrorEvidence(message));
  };
  const onFailure = (request: import("@playwright/test").Request) =>
    failedRequests.push(request.method());
  page.on("request", onRequest);
  page.on("response", onResponse);
  page.on("console", onConsole);
  page.on("requestfailed", onFailure);
  try {
    await input.fill(query);
    expect(
      (await input.inputValue()).length,
      `${label} retained input length`,
    ).toBe(query.length);
    const displayed = await collectAllContactKeys(page);
    const expected = expectedSearch(contacts, query).map(contactKey);
    expect(displayed.length, `${label} displayed count`).toBe(expected.length);
    expect(
      JSON.stringify(displayed.sort()) === JSON.stringify(expected.sort()),
      `${label} displayed values and multiplicity`,
    ).toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${label} document layout remains stable`,
    ).toBe(true);
    if (screenshot) {
      await expect(
        page.getByText("No attendees found", { exact: true }),
      ).toBeVisible();
      const directory = resolve(
        "projects/cdb/screen_shots",
        process.env.CDB_ATTENDEES_RUN_ID!,
      );
      mkdirSync(directory, { recursive: true });
      await page.getByText("No attendees found", { exact: true }).screenshot({
        path: resolve(directory, `att06-${label}.png`),
      });
    }
    expect(
      apiRequests.every((request) => request.startsWith("GET ")),
      `${label} API reads only`,
    ).toBe(true);
    expect(apiResponses.every((status) => status >= 200 && status < 600)).toBe(
      true,
    );
    expect(consoleErrors.length,
      `${label} console errors; browser=${test.info().project.name}; details=${JSON.stringify(consoleErrors)}`)
      .toBe(0);
    expect(failedRequests.length, `${label} failed requests`).toBe(0);
    return displayed;
  } catch (error) {
    if (consoleErrors.length) {
      await test.info().attach("sanitized-boundary-console-errors", {
        body: Buffer.from(JSON.stringify(consoleErrors, null, 2)),
        contentType: "application/json",
      });
    }
    throw error;
  } finally {
    page.off("request", onRequest);
    page.off("response", onResponse);
    page.off("console", onConsole);
    page.off("requestfailed", onFailure);
  }
}

function approvedTarget() {
  if (
    !process.env.CDB_BASE_URL ||
    new URL(process.env.CDB_BASE_URL).origin !== origin
  )
    throw new Error("Blocked: missing or unapproved CDB_BASE_URL");
}
// Current standing limits apply across every browser project in one execution.
// A full five-browser write run needs separately approved 5 + 40 limits.
const contactsPostBudgets = { att12: 1, att13: 8 } as const;
function writeLedger(runId: string) {
  return resolve("projects/cdb/results", runId, "attendee-write-ledger");
}
function reserveContactsPost(runId: string, project: string,
  kind: keyof typeof contactsPostBudgets, scenario: string) {
  const directory = writeLedger(runId);
  mkdirSync(directory, { recursive: true });
  if (existsSync(resolve(directory, ".stop")))
    throw new Error("Blocked: a prior attendee write in this run had an unexpected or uncertain outcome");
  const used = readdirSync(directory).filter(name => name.includes(`-${kind}-`) && name.endsWith(".slot")).length;
  if (used >= contactsPostBudgets[kind])
    throw new Error(`Blocked: authorized ${kind.toUpperCase()} ${contactsPostBudgets[kind]}-POST execution budget exhausted; cross-browser expansion requires approval`);
  const slot = resolve(directory, `${project}-${kind}-${scenario}.slot`);
  writeFileSync(slot, "reserved before attendee POST", { flag: "wx" });
}
function stopContactsPosts(runId: string) {
  const directory = writeLedger(runId);
  mkdirSync(directory, { recursive: true });
  const marker = resolve(directory, ".stop");
  if (!existsSync(marker)) writeFileSync(marker, "Stop after unexpected or uncertain attendee POST", { flag: "wx" });
}
async function protect(context: BrowserContext, allowLogin = false) {
  let loginUsed = false;
  await context.route("**/*", async (route) => {
    const request = route.request(),
      url = new URL(request.url());
    if (["GET", "HEAD", "OPTIONS"].includes(request.method()))
      return route.continue();
    if (
      allowLogin &&
      !loginUsed &&
      url.origin === origin &&
      url.pathname === "/api/session/login" &&
      request.method() === "POST"
    ) {
      loginUsed = true;
      return route.continue();
    }
    writeAttempts++;
    await route.abort("blockedbyclient");
  });
}
async function loaded(page: Page) {
  const browserRead = page.waitForResponse(
    (r) =>
      new URL(r.url()).origin === origin &&
      new URL(r.url()).pathname === "/api/contacts" &&
      r.request().method() === "GET",
    { timeout: 15_000 },
  );
  await page.goto("/contacts");
  const browserResponse = await browserRead;
  expect(browserResponse.status(), "Browser GET /api/contacts status").toBe(200);
  await expect(
    page.getByRole("heading", { name: "All attendees", exact: true }),
  ).toBeVisible();
  const response = await page.context().request.get(`${origin}/api/contacts`, {
    timeout: 15_000,
  });
  const result = { status: response.status(), body: await response.json() };
  expect(result.status, "Authenticated API GET /api/contacts status").toBe(200);
  expect(Array.isArray(result.body?.contacts), "Contacts response array").toBe(true);
  expect(Number.isInteger(result.body?.total), "Contacts response total").toBe(true);
  expect(result.body.total, "Contacts total matches record count").toBe(result.body.contacts.length);
  if (!test.info().annotations.some(annotation => annotation.type === 'api validation'
    && annotation.description?.startsWith('GET /api/contacts'))) {
    test.info().annotations.push({ type: 'api validation', description:
      `GET /api/contacts HTTP ${result.status}; JSON parsed; contacts array=${Array.isArray(result.body?.contacts)}; total matches=${result.body?.total === result.body?.contacts?.length}` });
  }
  if (!test.info().annotations.some(annotation => annotation.type === 'browser network'
    && annotation.description?.startsWith('GET /api/contacts'))) {
    test.info().annotations.push({ type: 'browser network', description:
      `GET /api/contacts HTTP ${browserResponse.status()}; method/path/host matched during Attendees navigation` });
  }
  return result;
}
async function openForm(page: Page) {
  await page.getByRole("button", { name: "Add attendee", exact: true }).click();
  const form = page
    .locator("form")
    .filter({ has: page.locator('input[name="first_name"]') });
  await expect(form).toBeVisible();
  return form;
}

test.beforeEach(() => {
  approvedTarget();
});

test("CDB-ATT-01 unauthenticated access", async ({ page, context }) => {
  await protect(context);
  await test.step("Verify actual session response and login redirect", async () => {
    const pending = page.waitForResponse(
      (r) =>
        new URL(r.url()).origin === origin &&
        new URL(r.url()).pathname === "/api/session" &&
        r.request().method() === "GET",
    );
    await page.goto("/contacts");
    const response = await pending;
    const body = await response.json();
    expect(response.status()).toBe(200);
    expect(body.active === false, "Session reports unauthenticated state").toBe(
      true,
    );
    await expect(page).toHaveURL(`${origin}/login`);
    await expect(
      page.getByRole("heading", { name: "Welcome back." }),
    ).toBeVisible();
  });
});

test.describe("CDB-ATT-12 authorized write", () => {
test("CDB-ATT-12 Save success and actual API @write", async ({
  browser,
}, info) => {
  const runId = process.env.CDB_ATTENDEES_RUN_ID || "";
  const dataKeys = [
    "first_name",
    "last_name",
    "email",
    "company",
    "city",
    "state",
    "country",
  ] as const;
  if (
    process.env.CI ||
    info.retry ||
    info.repeatEachIndex ||
    !runId ||
    existsSync(resolve('projects/cdb/results', runId, info.project.name, 'att12-traceability.json')) ||
    !process.env.CDB_BASE_URL ||
    new URL(process.env.CDB_BASE_URL).origin !== origin ||
    new URL(process.env.CDB_BASE_URL).pathname !== "/" ||
    !process.env.CDB_USERNAME ||
    !process.env.CDB_PASSWORD
  )
    throw new Error(
      "Blocked: ATT-12 local standing authorization requires a fresh run ID, approved Staging URL/account, and zero retries",
    );

  const context = await browser.newContext({
    baseURL: origin,
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
  });
  const page = await context.newPage();
  let loginPosts = 0,
    creationPosts = 0,
    unexpectedWrites = 0,
    readyToWrite = false,
    saveReserved = false,
    saveVerified = false;
  let returnedId: string | undefined, responseStatus: number | undefined;
  let requestKeys: string[] = [],
    responseKeys: string[] = [];
  let requestMatched = false,
    responseMatched = false,
    freshReadMatched = false,
    existingChanged = 0,
    concurrentNew = 0;
  const outputDirectory = resolve("projects/cdb/results", runId, info.project.name);
  mkdirSync(outputDirectory, { recursive: true });
  const unique = `${Date.now().toString(36)}${randomUUID()
    .replace(/[^a-z]/gi, "")
    .slice(0, 12)}`;
  const data = {
    first_name: `Qa${unique}`.slice(0, 100),
    last_name: "Attendee",
    email: `qa-${unique}@test.com`.slice(0, 150),
    company: "",
    city: "Quezon City",
    state: "Metro Manila",
    country: "PH",
  };
  await context.route("**/*", async (route) => {
    const request = route.request(),
      url = new URL(request.url());
    if (["GET", "HEAD", "OPTIONS"].includes(request.method()))
      return route.continue();
    if (
      url.origin === origin &&
      url.pathname === "/api/session/login" &&
      request.method() === "POST" &&
      loginPosts++ === 0
    )
      return route.continue();
    if (
      readyToWrite &&
      url.origin === origin &&
      url.pathname === "/api/contacts" &&
      request.method() === "POST" &&
      creationPosts === 0
    ) {
      creationPosts++; // Count before transmission, including rejection or timeout.
      readyToWrite = false;
      return route.continue();
    }
    unexpectedWrites++;
    await route.abort("blockedbyclient");
  });
  try {
    await page.goto("/login");
    for (const [label, value] of [
      ["Email address", process.env.CDB_USERNAME],
      ["Password", process.env.CDB_PASSWORD],
    ]) {
      await page
        .getByRole("textbox", { name: label!, exact: true })
        .evaluate((input: HTMLInputElement, secret) => {
          Object.getOwnPropertyDescriptor(
            HTMLInputElement.prototype,
            "value",
          )!.set!.call(input, secret);
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }, value);
    }
    const loginResponse = page.waitForResponse(
      (response) =>
        new URL(response.url()).origin === origin &&
        new URL(response.url()).pathname === "/api/session/login" &&
        response.request().method() === "POST",
    );
    await page.getByRole("button", { name: "Log in", exact: true }).click();
    expect((await loginResponse).status()).toBe(200);
    await expect(page).toHaveURL(`${origin}/dashboard`);
    await expect(page.getByRole("link", { name: "Attendees", exact: true })).toBeVisible();

    const before = await loaded(page);
    expect(before.status).toBe(200);
    const original = before.body.contacts as Contact[];
    expect(Array.isArray(original)).toBe(true);
    expect(before.body.total).toBe(original.length);
    const originalById = new Map(
      original.map((contact) => [contact.id, JSON.stringify(contact)]),
    );
    expect(originalById.size).toBe(original.length);

    const form = await openForm(page);
    const enabledCompanies = await form
      .locator('select[name="company"] option')
      .evaluateAll((options) =>
        options
          .filter(
            (option) =>
              !(option as HTMLOptionElement).disabled &&
              (option as HTMLOptionElement).value,
          )
          .map((option) => (option as HTMLOptionElement).value),
      );
    if (enabledCompanies.length) data.company = enabledCompanies[0];
    for (const name of [
      "first_name",
      "last_name",
      "email",
      "city",
      "state",
      "country",
    ] as const) {
      const input = form.locator(`input[name="${name}"]`);
      await input.fill(data[name]);
      expect(
        (await input.inputValue()) === data[name],
        `${name} retained generated value`,
      ).toBe(true);
      expect(
        await input.evaluate(
          (element: HTMLInputElement) => element.validity.valid,
        ),
        `${name} locally valid`,
      ).toBe(true);
    }
    await form.locator('select[name="company"]').selectOption(data.company);
    expect(
      await form.evaluate((element: HTMLFormElement) =>
        element.checkValidity(),
      ),
      "Generated form is valid",
    ).toBe(true);
    expect(
      original.some((contact) => contact.email === data.email),
      "Synthetic email is fresh",
    ).toBe(false);
    const screenshotDirectory = resolve("projects/cdb/screen_shots", runId, info.project.name);
    mkdirSync(screenshotDirectory, { recursive: true });
    await form.screenshot({
      path: resolve(screenshotDirectory, "att12-valid-form-masked.png"),
      mask: [form.locator("input"), form.locator("select")],
    });

    let savedRequest: import("@playwright/test").Request | undefined;
    const onRequest = (request: import("@playwright/test").Request) => {
      const url = new URL(request.url());
      if (
        url.origin === origin &&
        url.pathname === "/api/contacts" &&
        request.method() === "POST"
      )
        savedRequest = request;
    };
    page.on("request", onRequest);
    const saveResponse = page.waitForResponse(
      (response) =>
        new URL(response.url()).origin === origin &&
        new URL(response.url()).pathname === "/api/contacts" &&
        response.request().method() === "POST",
      { timeout: 15000 },
    ).then(async response => ({ status: response.status(), body: await response.json() }));
    reserveContactsPost(runId, info.project.name, "att12", "save");
    saveReserved = true;
    readyToWrite = true;
    try {
      await form
        .getByRole("button", { name: "Add attendee", exact: true })
        .click(); // Exactly one Save action.
      const response = await saveResponse;
      responseStatus = response.status;
      const body = response.body;
      const payload = savedRequest?.postDataJSON();
      requestKeys = payload ? Object.keys(payload).sort() : [];
      responseKeys =
        body && typeof body === "object" ? Object.keys(body).sort() : [];
      requestMatched =
        !!payload &&
        dataKeys.every((key) => payload[key] === data[key]) &&
        JSON.stringify(Object.keys(payload).sort()) ===
          JSON.stringify([...dataKeys].sort());
      responseMatched =
        !!body &&
        dataKeys.every((key) => body[key] === data[key]) &&
        ["id", "tradeshows", "name", "tags", "color"].every((key) =>
          Object.hasOwn(body, key),
        );
      returnedId = typeof body.id === "string" ? body.id : undefined;
      expect(creationPosts, "Exactly one creation request transmitted").toBe(1);
      expect(unexpectedWrites, "No other write attempt").toBe(0);
      expect(
        savedRequest?.headers()["content-type"]?.includes("application/json"),
      ).toBe(true);
      expect(requestMatched, "Actual JSON payload matches generated data").toBe(
        true,
      );
      expect(responseStatus, "Actual Save HTTP status").toBe(201);
      expect(
        returnedId && !originalById.has(returnedId),
        "Response has one new ID",
      ).toBeTruthy();
      expect(responseMatched, "Response fields match generated data").toBe(
        true,
      );
      test.info().annotations.push({ type: 'api validation', description:
        `POST /api/contacts HTTP ${responseStatus}; one request; JSON payload matched=${requestMatched}; response fields matched=${responseMatched}; returned ID present=${!!returnedId}` });
    } finally {
      readyToWrite = false;
      page.off("request", onRequest);
    }

    await expect(form).toHaveCount(0);
    await expect(page).toHaveURL(`${origin}/contacts`);
    await page
      .getByRole("heading", { name: "All attendees", exact: true })
      .screenshot({
        path: resolve(screenshotDirectory, "att12-after-save-safe-heading.png"),
      });

    const fresh = await loaded(page);
    expect(fresh.status).toBe(200);
    const after = fresh.body.contacts as Contact[];
    expect(Array.isArray(after)).toBe(true);
    const created = after.filter((contact) => contact.email === data.email);
    freshReadMatched =
      created.length === 1 &&
      created[0]?.id === returnedId &&
      dataKeys.every((key) => created[0]?.[key] === data[key]);
    existingChanged = after.filter(
      (contact) =>
        originalById.has(contact.id) &&
        originalById.get(contact.id) !== JSON.stringify(contact),
    ).length;
    concurrentNew = after.filter(
      (contact) => !originalById.has(contact.id) && contact.id !== returnedId,
    ).length;
    expect(
      freshReadMatched,
      "Fresh read contains matching created ID and fields",
    ).toBe(true);
    if (existingChanged)
      throw new Error(
        "Unresolved: existing records changed; attribution requires investigation",
      );
    if (concurrentNew)
      throw new Error(
        "Unresolved: concurrent new records prevent attribution of total-count change",
      );
    expect(after.length, "Exactly one new contact in fresh dataset").toBe(
      original.length + 1,
    );
    expect(fresh.body.total, "Fresh API total increased by one").toBe(
      before.body.total + 1,
    );
    expect(unexpectedWrites, "No unauthorized write attempts").toBe(0);
    verifiedQaContact = created[0];
    saveVerified = true;
  } finally {
    readyToWrite = false;
    if (saveReserved && !saveVerified) stopContactsPosts(runId);
    writeFileSync(
      resolve(outputDirectory, "att12-traceability.json"),
      JSON.stringify(
        {
          runId,
          syntheticData: data,
          returnedRecordId: returnedId || null,
          creationBudget: 1,
          creationRequestsTransmitted: creationPosts,
          unexpectedWriteAttemptsBlocked: unexpectedWrites,
          actualApi: {
            method: "POST",
            path: "/api/contacts",
            status: responseStatus || null,
            requestKeys,
            responseKeys,
            payloadMatched: requestMatched,
            responseMatched,
          },
          freshRead: {
            matched: freshReadMatched,
            existingChanged,
            concurrentNew,
          },
          retention: "retained in Staging; cleanup not required",
          mocked: false,
        },
        null,
        2,
      ),
    );
    await context.close();
  }
});
});

type Att13Case = {
  id: string;
  expectedMessage: string;
  variation: (valid: Record<string, unknown>) => Record<string, unknown>;
  usesExistingFixture?: boolean;
  expectedStatus?: number;
};

const att13Fields = [
  "first_name", "last_name", "email", "company", "city", "state", "country",
] as const;
const att13Cases: Att13Case[] = [
  { id: "empty First Name", expectedMessage: "First name: String should have at least 1 character", variation: valid => ({ ...valid, first_name: "" }) },
  { id: "empty Email", expectedMessage: "Email: String should have at least 3 characters", variation: valid => ({ ...valid, email: "" }) },
  { id: "invalid email format", expectedMessage: "Email: Enter a valid email address.", variation: valid => ({ ...valid, email: `${valid.email}@` }) },
  { id: "invalid Country format", expectedMessage: "Country: Use a two-letter country code, such as PH or US.", variation: valid => ({ ...valid, country: "P1" }) },
  { id: "First Name above 100 characters", expectedMessage: "First name: String should have at most 100 characters", variation: valid => ({ ...valid, first_name: "Q".repeat(101) }) },
  { id: "missing First Name JSON property", expectedMessage: "First name: Field required", variation: valid => { const copy = { ...valid }; delete copy.first_name; return copy; } },
  { id: "numeric First Name type", expectedMessage: "First name: Input should be a valid string", variation: valid => ({ ...valid, first_name: 12345 }) },
  { id: "completely identical attendee information", usesExistingFixture: true, expectedStatus: 409, expectedMessage: "An attendee with the same first name, last name, and email already exists.", variation: valid => valid },
];

function att13DetailMessages(detail: unknown): string[] {
  if (typeof detail === "string") return [detail];
  if (Array.isArray(detail)) return detail.flatMap(att13DetailMessages);
  if (detail && typeof detail === "object") {
    const item = detail as Record<string, unknown>;
    return [item.msg, item.message].filter((value): value is string => typeof value === "string");
  }
  return [];
}

test.describe("CDB-ATT-13-04 approved backend validation @write", () => {
  for (const scenario of att13Cases) {
    test(`CDB-ATT-13-04 ${scenario.id} @write`, async ({ browser }, info) => {
      const runId = String(info.config.metadata.attendeesRunId || "");
      const configured = process.env.CDB_BASE_URL;
      const blocked: string[] = [];
      if (process.env.CI) blocked.push("CI excludes attendee write tests");
      if (info.retry || info.repeatEachIndex || info.project.retries !== 0)
        blocked.push("zero retries and one execution required");
      if (info.config.workers !== 1) blocked.push("one worker required");
      if (!runId || process.env.CDB_ATTENDEES_RUN_ID !== runId)
        blocked.push("runner and worker Run IDs do not match");
      let approvedUrl = false;
      try {
        const url = new URL(configured || "");
        approvedUrl = url.origin === origin && url.pathname === "/";
      } catch { /* Report the target failure without exposing its value. */ }
      if (!approvedUrl) blocked.push("approved CDB Staging base URL required");
      if (!process.env.CDB_USERNAME || !process.env.CDB_PASSWORD)
        blocked.push("Staging credentials are missing");
      if (blocked.length) throw new Error(`Blocked: ATT-13-04 authorization: ${blocked.join("; ")}`);

      const directory = resolve("projects/cdb/results", runId, info.project.name, "att13-04");
      mkdirSync(directory, { recursive: true });
      const slot = resolve(directory, `${scenario.id.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.slot`);
      const stopFile = resolve(directory, ".stop");
      if (existsSync(stopFile)) throw new Error("Blocked: ATT-13-04 run stopped after an uncertain or unexpected prior outcome");
      if (existsSync(slot)) throw new Error("Blocked: ATT-13-04 scenario already reserved in this run");

      const context = await browser.newContext({ baseURL: origin, serviceWorkers: "block" });
      let loginPosts = 0;
      let blockedBrowserWrites = 0;
      await context.route("**/*", async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (["GET", "HEAD", "OPTIONS"].includes(request.method())) return route.continue();
        if (request.method() === "POST" && url.origin === origin &&
            url.pathname === "/api/session/login" && loginPosts === 0) {
          loginPosts++;
          return route.continue();
        }
        blockedBrowserWrites++;
        return route.abort("blockedbyclient");
      });

      const metadata: Record<string, unknown> = {
        scenario: scenario.id, actualApi: true, mocked: false,
        requestMethod: "POST", requestPath: "/api/contacts", transmitted: false,
      };
      try {
        await test.step("Authenticate approved Staging account", async () => {
          const page = await context.newPage();
          try {
            await page.goto("/login");
            for (const [label, value] of [
              ["Email address", process.env.CDB_USERNAME!],
              ["Password", process.env.CDB_PASSWORD!],
            ]) {
              await page.getByRole("textbox", { name: label, exact: true })
                .evaluate((input: HTMLInputElement, secret) => {
                  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, secret);
                  input.dispatchEvent(new Event("input", { bubbles: true }));
                }, value);
            }
            const pending = page.waitForResponse(response => {
              const url = new URL(response.url());
              return url.origin === origin && url.pathname === "/api/session/login" &&
                response.request().method() === "POST";
            });
            await page.getByRole("button", { name: "Log in", exact: true }).click();
            expect((await pending).status()).toBe(200);
            await expect(page).toHaveURL(`${origin}/dashboard`);
          } finally { await page.close(); }
        });

        const readContacts = async () => {
          const response = await context.request.get(`${origin}/api/contacts`, { timeout: 15_000 });
          expect(response.status(), "GET /api/contacts status").toBe(200);
          const body = await response.json();
          expect(Array.isArray(body.contacts), "contacts array").toBe(true);
          expect(body.total, "total equals contacts length").toBe(body.contacts.length);
          const records = new Map<string, Contact>(body.contacts.map((record: Contact) => [String(record.id), record]));
          expect(records.size, "unique contact IDs").toBe(body.contacts.length);
          expect(records.has("undefined") || records.has("null"), "all contact IDs present").toBe(false);
          return { records, total: body.total as number };
        };

        const before = await test.step("Capture fresh authenticated contacts baseline", readContacts);
        const unique = randomUUID().replace(/-/g, "").slice(0, 16);
        let valid: Record<string, unknown> = {
          first_name: `Qa${unique}`, last_name: "Backend",
          email: `qa-${unique}@test.com`, company: "", city: "Quezon City",
          state: "Metro Manila", country: "PH",
        };
        if (scenario.usesExistingFixture) {
          const existing = verifiedQaContact && before.records.get(String(verifiedQaContact.id));
          const verified = existing &&
            existing.email === verifiedQaContact?.email &&
            existing.email.toLowerCase().endsWith("@test.com") &&
            att13Fields.every(field => typeof existing[field] === "string") &&
            att13Fields.every(field => existing[field] === verifiedQaContact?.[field]);
          metadata.verifiedFixtureAvailable = Boolean(verified);
          test.skip(!verified,
            "Blocked: ATT-12 did not verify an automation-created QA attendee in this browser worker, or the fresh contacts GET no longer matches it; no duplicate was submitted");
          valid = Object.fromEntries(att13Fields.map(field => [field, existing![field]]));
        }
        const payload = scenario.variation(valid);
        metadata.requestKeys = Object.keys(payload);
        metadata.fieldTypes = Object.fromEntries(Object.entries(payload).map(([key, value]) => [key, typeof value]));
        metadata.fieldLengths = Object.fromEntries(Object.entries(payload).filter(([, value]) => typeof value === "string").map(([key, value]) => [key, (value as string).length]));

        const response = await test.step("Submit one bounded actual contacts POST", async () => {
          if (existsSync(stopFile)) throw new Error("Blocked: ATT-13-04 run stop marker present");
          const used = readdirSync(directory).filter(name => name.endsWith(".slot")).length;
          expect(used, "ATT-13-04 write budget remaining").toBeLessThan(8);
          reserveContactsPost(runId, info.project.name, "att13", scenario.id.replace(/[^a-z0-9]+/gi, "-").toLowerCase());
          // Exclusive reservation prevents a repeated command from resending this scenario.
          writeFileSync(slot, "reserved before POST", { flag: "wx" });
          metadata.transmitted = true; // Conservative count if the request times out.
          return context.request.post(`${origin}/api/contacts`, {
            data: payload, timeout: 15_000,
            headers: { "content-type": "application/json" },
          });
        });
        metadata.status = response.status();
        const body = await response.json();
        metadata.responseKeys = Object.keys(body);
        const messages = att13DetailMessages(body.detail);
        metadata.validationMessages = messages.map(message =>
          message === scenario.expectedMessage ? message : "[unexpected message redacted]");
        const after = await test.step("Fresh GET verifies creation or rejection and existing-record integrity", readContacts);
        const added = [...after.records.keys()].filter(id => !before.records.has(id));
        const removed = [...before.records.keys()].filter(id => !after.records.has(id));
        const changed = [...before.records.keys()].filter(id => after.records.has(id) &&
          JSON.stringify(before.records.get(id)) !== JSON.stringify(after.records.get(id)));
        metadata.baselineTotal = before.total;
        metadata.afterTotal = after.total;
        metadata.addedCount = added.length;
        metadata.removedCount = removed.length;
        metadata.changedCount = changed.length;

        await test.step("Assert approved business outcome and actual API contract", async () => {
          expect(removed.length, "no existing record removed").toBe(0);
          expect(changed.length, "no existing record modified").toBe(0);
          expect(response.status(), "approved rejection status").toBe(scenario.expectedStatus ?? 422);
          expect(Object.hasOwn(body, "detail"), "validation response detail").toBe(true);
          expect(messages.includes(scenario.expectedMessage), "observed rejection message").toBe(true);
          expect(added.length, "rejected submission creates no record").toBe(0);
          expect(after.total, "rejected submission preserves total count").toBe(before.total);
          expect(blockedBrowserWrites, "no unexpected browser write attempts").toBe(0);
        });
      } catch (error) {
        // Once a POST is reserved, any failure or uncertain result stops every
        // remaining ATT-13-04 scenario in this run, including a new worker.
        if (metadata.transmitted && !existsSync(stopFile)) {
          writeFileSync(stopFile, "Stop after uncertain or unexpected contacts POST outcome", { flag: "wx" });
        }
        if (metadata.transmitted) stopContactsPosts(runId);
        throw error;
      } finally {
        writeFileSync(resolve(directory, `${scenario.id.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.json`), JSON.stringify(metadata, null, 2));
        await context.close();
      }
    });
  }
});

test.describe("approved read-only attendees checks", () => {
  test.beforeAll(async ({ browser }, info) => {
    approvedTarget();
    if (info.retry || info.repeatEachIndex)
      throw new Error("Blocked: repeated authenticated runs require review");
    const missing = ["CDB_USERNAME", "CDB_PASSWORD"].filter(
      (key) => !process.env[key],
    );
    if (missing.length)
      throw new Error(`Blocked: missing ${missing.join(", ")}`);
    authenticated = await browser.newContext({
      baseURL: origin,
      viewport: { width: 1440, height: 900 },
      serviceWorkers: "block",
    });
    await protect(authenticated, true);
    const page = await authenticated.newPage();
    try {
      await page.goto("/login");
      // Set secret fields outside Playwright action arguments to keep reports free of credentials.
      for (const [label, value] of [
        ["Email address", process.env.CDB_USERNAME!],
        ["Password", process.env.CDB_PASSWORD!],
      ]) {
        await page
          .getByRole("textbox", { name: label, exact: true })
          .evaluate((input: HTMLInputElement, secret) => {
            Object.getOwnPropertyDescriptor(
              HTMLInputElement.prototype,
              "value",
            )!.set!.call(input, secret);
            input.dispatchEvent(new Event("input", { bubbles: true }));
          }, value);
      }
      const pending = page.waitForResponse(
        (r) =>
          new URL(r.url()).origin === origin &&
          new URL(r.url()).pathname === "/api/session/login" &&
          r.request().method() === "POST",
      );
      await page.getByRole("button", { name: "Log in", exact: true }).click();
      expect((await pending).status()).toBe(200);
      await expect(page).toHaveURL(`${origin}/dashboard`);
      await expect(page.getByRole("link", { name: "Attendees", exact: true })).toBeVisible();
    } finally {
      await page.close();
    }
    // After authentication, every non-read method is blocked, including another login.
    await authenticated.unroute("**/*");
    await protect(authenticated);
  });
  test.afterAll(async () => {
    await authenticated?.close();
  });
  test.afterEach(() => {
    expect(
      writeAttempts,
      "Unexpected non-read requests blocked before transmission",
    ).toBe(0);
  });

  // Fresh pages isolate filters, form state and viewport while bounding authentication to one session.
  async function inspect(action: (page: Page) => Promise<void>) {
    const page = await authenticated.newPage();
    try {
      await action(page);
    } finally {
      await page.close();
    }
  }

  test("CDB-ATT-02 authenticated list structure", async () => {
    await inspect(async (page) => {
      await loaded(page);
      await test.step("Verify headings, columns and accessible controls", async () => {
        await expect(
          page.getByRole("heading", { name: "Attendees", exact: true }),
        ).toBeVisible();
        for (const label of [
          "First name",
          "Last name",
          "Email",
          "Company",
          "City",
          "State",
          "Tradeshows",
          "Country",
          "Actions",
        ])
          await expect(
            page.getByRole("columnheader", { name: label, exact: true }),
          ).toBeVisible();
        await expect(
          page.getByRole("textbox", { name: "Search attendees" }),
        ).toBeVisible();
        await expect(
          page.getByRole("combobox", { name: "Filter by tradeshow" }),
        ).toBeVisible();
        await expect(
          page.getByRole("button", { name: "Previous page", exact: true }),
        ).toBeVisible();
        await expect(
          page.getByRole("button", { name: "Next page", exact: true }),
        ).toBeVisible();
      });
    });
  });

  test("CDB-ATT-03 actual list API and displayed-record reconciliation", async () => {
    await inspect(async (page) => {
      const { status, body } = await loaded(page);
      expect(status).toBe(200);
      for (const key of [
        "contacts",
        "total",
        "companies",
        "tags",
        "tradeshows",
        "source",
      ])
        expect(Object.hasOwn(body, key), `Response contains ${key}`).toBe(true);
      expect(Array.isArray(body.contacts), "Contacts is an array").toBe(true);
      expect(
        Number.isInteger(body.total) && body.total >= 0,
        "Total is a nonnegative integer",
      ).toBe(true);
      expect(
        body.contacts.every((record: Record<string, unknown>) =>
          [
            "id",
            "first_name",
            "last_name",
            "email",
            "company",
            "city",
            "state",
            "country",
            "name",
            "tradeshows",
            "tags",
            "color",
          ].every((key) => Object.hasOwn(record, key)),
        ),
        "Contact schema matches observed keys",
      ).toBe(true);
      await test.step("Compare every displayed row with the actual source multiset", async () => {
        const displayed = await collectAllContactKeys(page);
        const source = (body.contacts as Contact[]).map(contactKey);
        expect(
          displayed.length,
          "Displayed record count matches the source array",
        ).toBe(source.length);
        expect(
          JSON.stringify(displayed.sort()) === JSON.stringify(source.sort()),
          "Displayed records and multiplicity match the contacts response",
        ).toBe(true);
        expect(displayed.length).toBe(body.total);
      });
    });
  });

  test("CDB-ATT-12 read-only contacts baseline prerequisite", async () => {
    await inspect(async page => {
      await monitorReadOnly(page, async () => {
        for (let read = 1; read <= 3; read++) {
          await test.step(`Parse authorized contacts read ${read}`, async () => {
            const { status, body } = await loaded(page);
            expect(status, 'Actual contacts HTTP status').toBe(200);
            for (const key of ['contacts', 'total', 'companies', 'tags', 'tradeshows', 'source'])
              expect(Object.hasOwn(body, key), `Contacts response includes ${key}`).toBe(true);
            expect(Array.isArray(body.contacts), 'Contacts is an array').toBe(true);
            expect(Number.isInteger(body.total) && body.total >= 0, 'Total is a nonnegative integer').toBe(true);
            expect(body.total, 'Total matches the contact array').toBe(body.contacts.length);
            const ids = (body.contacts as Contact[]).map(contact => contact.id);
            expect(ids.every(id => typeof id === 'string' && id.length > 0), 'Each contact has a stable-shaped ID').toBe(true);
            expect(new Set(ids).size, 'Contact IDs are unique in this baseline').toBe(ids.length);
            test.info().annotations.push({ type: 'sanitized baseline',
              description: `read=${read}; status=${status}; records=${body.contacts.length}; uniqueIds=${new Set(ids).size}` });
          });
        }
        const directory = resolve('projects/cdb/screen_shots', process.env.CDB_ATTENDEES_RUN_ID!);
        mkdirSync(directory, { recursive: true });
        await page.getByRole('heading', { name: 'All attendees', exact: true }).screenshot({
          path: resolve(directory, 'att12-read-only-baseline-heading.png') });
      });
    });
  });

  for (const field of searchFields) {
    test(`CDB-ATT-04 positive search from ${field}`, async () => {
      await inspect(async (page) => {
        const { status, body } = await loaded(page);
        expect(status).toBe(200);
        for (const key of [
          "contacts",
          "total",
          "companies",
          "tags",
          "tradeshows",
          "source",
        ])
          expect(
            Object.hasOwn(body, key),
            `Contacts response includes ${key}`,
          ).toBe(true);
        const contacts = body.contacts as Contact[];
        expect(Array.isArray(contacts)).toBe(true);
        expect(
          contacts.every(
            (contact) =>
              searchFields.every((key) => Object.hasOwn(contact, key)) &&
              Object.hasOwn(contact, "id") &&
              Array.isArray(contact.tradeshows),
          ),
          "Every source record has the confirmed search fields and ID",
        ).toBe(true);
        const fixture = discriminatingFixture(contacts, field);
        test.skip(
          !fixture,
          `Blocked: no field-discriminating ${field} fixture in the authorized dataset`,
        );
        const whole = fixture!.value;
        const variants = [
          ["whole-field", whole],
          [
            "partial",
            whole.slice(0, Math.max(1, Math.floor(whole.length / 2))),
          ],
          ["uppercase", whole.toUpperCase()],
          ["lowercase", whole.toLowerCase()],
          ["leading spaces", `  ${whole}`],
          ["trailing spaces", `${whole}  `],
        ] as const;
        const results = new Map<string, string[]>();
        for (const [label, query] of variants) {
          await test.step(`${field}: ${label} search`, async () => {
            // A fresh page load resets search, tradeshow and pagination without a second login.
            if (results.size) await loaded(page);
            const search = page.getByRole("textbox", {
              name: "Search attendees",
            });
            const filter = page.getByRole("combobox", {
              name: "Filter by tradeshow",
            });
            await expect(search).toHaveValue("");
            await expect(filter).toHaveValue("");
            await expect(
              page.locator('button[aria-current="page"]'),
            ).toHaveText("1");
            const requests: string[] = [],
              responses: string[] = [];
            const onRequest = (request: import("@playwright/test").Request) => {
              if (new URL(request.url()).origin === origin)
                requests.push(
                  `${request.method()} ${new URL(request.url()).pathname}`,
                );
            };
            const onResponse = (
              response: import("@playwright/test").Response,
            ) => {
              if (new URL(response.url()).origin === origin)
                responses.push(
                  `${response.request().method()} ${new URL(response.url()).pathname} ${response.status()}`,
                );
            };
            page.on("request", onRequest);
            page.on("response", onResponse);
            try {
              await search.fill(query);
              const expected = expectedSearch(contacts, query).map(contactKey);
              const actual = await collectAllContactKeys(page);
              expect(
                actual.length,
                "Displayed count matches the approved search model",
              ).toBe(expected.length);
              expect(
                JSON.stringify(actual.sort()) ===
                  JSON.stringify(expected.sort()),
                "All eight displayed columns and duplicate multiplicities match source records",
              ).toBe(true);
              expect(
                actual.includes(contactKey(fixture!.contact)),
                "Selected field fixture appears",
              ).toBe(true);
              // Search may be client-side; listeners capture traffic without requiring a response.
              expect(
                requests.every((request) => request.startsWith("GET ")),
                "Search sent no write request",
              ).toBe(true);
              expect(
                responses.every((response) =>
                  / (2\d\d|3\d\d|4\d\d|5\d\d)$/.test(response),
                ),
              ).toBe(true);
              results.set(label, actual);
            } finally {
              page.off("request", onRequest);
              page.off("response", onResponse);
            }
          });
        }
        const wholeRows = results.get("whole-field")!;
        for (const label of [
          "uppercase",
          "lowercase",
          "leading spaces",
          "trailing spaces",
        ])
          expect(
            JSON.stringify(results.get(label)) === JSON.stringify(wholeRows),
            `${label} produces the same result multiset as the whole value`,
          ).toBe(true);
      });
    });
  }

  test("CDB-ATT-04 shared query preserves multiple records across pages", async () => {
    await inspect(async (page) => {
      const { status, body } = await loaded(page);
      expect(status).toBe(200);
      const contacts = body.contacts as Contact[];
      const firstPageSize = (await visibleContactKeys(page)).length;
      test.skip(firstPageSize === 0, "Blocked: no populated first page");
      const terms = contacts
        .flatMap((contact) =>
          searchFields.flatMap((field) => {
            const values =
              field === "tradeshows"
                ? contact.tradeshows
                : [fieldText(contact, field)];
            return values.flatMap((value) => [
              value.slice(0, 1),
              value.slice(0, 2),
              value.slice(0, 3),
            ]);
          }),
        )
        .filter((term) => /^[a-z]{1,3}$/i.test(term));
      const query = terms.find((term) => {
        const matches = expectedSearch(contacts, term);
        return (
          matches.length > firstPageSize && matches.length < contacts.length
        );
      });
      test.skip(
        !query,
        "Blocked: no authorized shared query spanning multiple pages",
      );
      const requestMethods: string[] = [],
        responseStatuses: number[] = [];
      const onRequest = (request: import("@playwright/test").Request) => {
        if (new URL(request.url()).origin === origin)
          requestMethods.push(request.method());
      };
      const onResponse = (response: import("@playwright/test").Response) => {
        if (new URL(response.url()).origin === origin)
          responseStatuses.push(response.status());
      };
      page.on("request", onRequest);
      page.on("response", onResponse);
      try {
        const search = page.getByRole("textbox", { name: "Search attendees" });
        const filter = page.getByRole("combobox", {
          name: "Filter by tradeshow",
        });
        await expect(search).toHaveValue("");
        await expect(filter).toHaveValue("");
        await expect(page.locator('button[aria-current="page"]')).toHaveText(
          "1",
        );
        await search.fill(query!);
        const expected = expectedSearch(contacts, query!).map(contactKey);
        const actual = await collectAllContactKeys(page);
        expect(actual.length).toBeGreaterThan(firstPageSize);
        expect(actual.length).toBe(expected.length);
        expect(
          JSON.stringify(actual.sort()) === JSON.stringify(expected.sort()),
          "Shared-query records and multiplicity match all API-backed pages",
        ).toBe(true);
        expect(
          requestMethods.every((method) => method === "GET"),
          "No search write request",
        ).toBe(true);
        expect(
          responseStatuses.every((status) => status >= 200 && status < 600),
        ).toBe(true);
      } finally {
        page.off("request", onRequest);
        page.off("response", onResponse);
      }
    });
  });

  for (const variant of [
    "empty",
    "spaces-only",
    "leading",
    "trailing",
    "surrounding",
  ] as const) {
    test(`CDB-ATT-06 ${variant} whitespace search`, async () => {
      await inspect(async (page) => {
        const contacts = await resetSearchState(page);
        const fixture = contacts.find((contact) =>
          /^[A-Za-z]{4,}$/.test(contact.first_name),
        );
        test.skip(
          !fixture,
          "Blocked: no suitable authorized first-name fixture",
        );
        const original = fixture!.first_name;
        const query =
          variant === "empty"
            ? ""
            : variant === "spaces-only"
              ? "   "
              : variant === "leading"
                ? `  ${original}`
                : variant === "trailing"
                  ? `${original}  `
                  : `  ${original}  `;
        await test.step(`Compare ${variant} results across every page`, async () => {
          const actual = await boundarySearch(page, contacts, query, variant);
          const baseline = (
            variant === "empty" || variant === "spaces-only"
              ? contacts
              : expectedSearch(contacts, original)
          )
            .map(contactKey)
            .sort();
          expect(
            JSON.stringify(actual.sort()) === JSON.stringify(baseline),
            `${variant} matches the approved baseline with multiplicities`,
          ).toBe(true);
        });
      });
    });
  }

  // Increasing order plus maxFailures=1 stops boundary escalation after instability.
  for (const length of [256, 512, 1024]) {
    test(`CDB-ATT-06 retains ${length}-character search`, async () => {
      await inspect(async (page) => {
        const contacts = await resetSearchState(page);
        const query = "q".repeat(length);
        await test.step(`Retain ${length} characters and reconcile results`, async () => {
          await boundarySearch(
            page,
            contacts,
            query,
            `length-${length}`,
            expectedSearch(contacts, query).length === 0,
          );
        });
      });
    });
  }

  test("CDB-ATT-06 clearing search restores full source dataset", async () => {
    await inspect(async (page) => {
      const contacts = await resetSearchState(page);
      await boundarySearch(page, contacts, "q".repeat(256), "before-clear");
      const apiMethods: string[] = [];
      const onRequest = (request: import("@playwright/test").Request) => {
        if (
          new URL(request.url()).origin === origin &&
          new URL(request.url()).pathname.startsWith("/api/")
        )
          apiMethods.push(request.method());
      };
      page.on("request", onRequest);
      try {
        await page.getByRole("button", { name: "Clear search" }).click();
        await expect(
          page.getByRole("textbox", { name: "Search attendees" }),
        ).toHaveValue("");
        const actual = await collectAllContactKeys(page);
        const expected = contacts.map(contactKey);
        expect(actual.length).toBe(expected.length);
        expect(
          JSON.stringify(actual.sort()) === JSON.stringify(expected.sort()),
          "Cleared search restores every source record and multiplicity",
        ).toBe(true);
        expect(apiMethods.every((method) => method === "GET")).toBe(true);
      } finally {
        page.off("request", onRequest);
      }
    });
  });

  test("CDB-ATT-07-01 enabled options and default full dataset", async () => {
    await inspect(async (page) => {
      await monitorReadOnly(page, async () => {
        const contacts = await resetSearchState(page);
        const options = await tradeshowOptions(page);
        expect(options.length).toBeGreaterThan(0);
        expect(options.filter((option) => option.selected)).toHaveLength(1);
        expect(options[0].value).toBe("");
        expect(options[0].selected).toBe(true);
        expect(options.every((option) => option.label.length > 0)).toBe(true);
        await expectDisplayedContacts(page, contacts, "default tradeshow");
        test
          .info()
          .annotations.push({
            type: "sanitized option metadata",
            description: `enabled=${options.length}; nondefault=${options.filter((option) => option.value).length}`,
          });
      });
    });
  });

  test("CDB-ATT-07-02 each tradeshow matches source records across pages", async () => {
    await inspect(async (page) => {
      await monitorReadOnly(page, async () => {
        const contacts = await resetSearchState(page);
        const options = (await tradeshowOptions(page)).filter(
          (option) => option.value,
        );
        test.skip(
          options.length === 0,
          "Blocked: no enabled nondefault tradeshow option",
        );
        for (const [index, option] of options.entries()) {
          await test.step(`Verify dynamic option ${index + 1}`, async () => {
            await resetSearchState(page);
            await selectTradeshow(page, option.value);
            const expected = contacts.filter((contact) =>
              contact.tradeshows.includes(option.value),
            );
            const count = await expectDisplayedContacts(
              page,
              expected,
              `option ${index + 1}`,
            );
            test
              .info()
              .annotations.push({
                type: "sanitized option result",
                description: `index=${index + 1}; rows=${count}`,
              });
          });
        }
      });
    });
  });

  for (const [group, field] of [
    ["name", "first_name"],
    ["email", "email"],
    ["company", "company"],
    ["location", "city"],
  ] as const) {
    test(`CDB-ATT-07-03 ${group} search intersects each tradeshow`, async () => {
      await inspect(async (page) => {
        await monitorReadOnly(page, async () => {
          const contacts = await resetSearchState(page);
          const options = (await tradeshowOptions(page)).filter(
            (option) => option.value,
          );
          test.skip(
            options.length === 0,
            "Blocked: no enabled nondefault tradeshow option",
          );
          for (const [index, option] of options.entries()) {
            const members = contacts.filter((contact) =>
              contact.tradeshows.includes(option.value),
            );
            const fixture = members
              .map((contact) => ({
                contact,
                query: contact[field]?.trim() || "",
              }))
              .find(
                (candidate) =>
                  candidate.query.length > 0 &&
                  expectedSearch(members, candidate.query).some(
                    (contact) => contact.id === candidate.contact.id,
                  ) &&
                  new Set(
                    [
                      ...members,
                      ...expectedSearch(contacts, candidate.query),
                    ].map((contact) => contact.id),
                  ).size > expectedSearch(members, candidate.query).length,
              );
            test.skip(
              !fixture,
              `Blocked: no ${group} AND/OR-discriminating authorized fixture for option ${index + 1}`,
            );
            await test.step(`Verify ${group} with dynamic option ${index + 1}`, async () => {
              await resetSearchState(page);
              await selectTradeshow(page, option.value);
              await page
                .getByRole("textbox", { name: "Search attendees" })
                .fill(fixture!.query);
              const expected = expectedSearch(members, fixture!.query);
              expect(expected.length).toBeLessThan(
                new Set([
                  ...members.map((contact) => contact.id),
                  ...expectedSearch(contacts, fixture!.query).map(
                    (contact) => contact.id,
                  ),
                ]).size,
              );
              const count = await expectDisplayedContacts(
                page,
                expected,
                `${group} option ${index + 1}`,
              );
              test
                .info()
                .annotations.push({
                  type: "sanitized combination",
                  description: `group=${group}; optionIndex=${index + 1}; queryLength=${fixture!.query.length}; rows=${count}`,
                });
            });
          }
        });
      });
    });
  }

  test("CDB-ATT-07-04 no-match under each tradeshow", async () => {
    await inspect(async (page) => {
      await monitorReadOnly(page, async () => {
        const contacts = await resetSearchState(page);
        const options = (await tradeshowOptions(page)).filter(
          (option) => option.value,
        );
        test.skip(
          options.length === 0,
          "Blocked: no enabled nondefault tradeshow option",
        );
        const query = "q".repeat(256);
        expect(expectedSearch(contacts, query)).toHaveLength(0);
        for (const [index, option] of options.entries()) {
          await resetSearchState(page);
          await selectTradeshow(page, option.value);
          await page
            .getByRole("textbox", { name: "Search attendees" })
            .fill(query);
          await expectDisplayedContacts(
            page,
            [],
            `no-match option ${index + 1}`,
          );
          await expect(
            page.getByText("No attendees found", { exact: true }),
          ).toBeVisible();
          if (index === 0) {
            const directory = resolve(
              "projects/cdb/screen_shots",
              process.env.CDB_ATTENDEES_RUN_ID!,
            );
            mkdirSync(directory, { recursive: true });
            await page
              .getByText("No attendees found", { exact: true })
              .screenshot({ path: resolve(directory, "att07-no-match.png") });
          }
        }
      });
    });
  });

  test("CDB-ATT-07-05 direct changes and filter clearing", async () => {
    await inspect(async (page) => {
      await monitorReadOnly(page, async () => {
        const contacts = await resetSearchState(page);
        const options = (await tradeshowOptions(page)).filter(
          (option) => option.value,
        );
        test.skip(
          options.length < 2,
          "Blocked: fewer than two enabled nondefault options",
        );
        await selectTradeshow(page, options[0].value);
        await expectDisplayedContacts(
          page,
          contacts.filter((contact) =>
            contact.tradeshows.includes(options[0].value),
          ),
          "first option",
        );
        await selectTradeshow(page, options[1].value);
        const members = contacts.filter((contact) =>
          contact.tradeshows.includes(options[1].value),
        );
        await expectDisplayedContacts(page, members, "changed option");
        const query = "q".repeat(256);
        expect(expectedSearch(contacts, query)).toHaveLength(0);
        await page
          .getByRole("textbox", { name: "Search attendees" })
          .fill(query);
        await expectDisplayedContacts(page, [], "before Clear search");
        await page.getByRole("button", { name: "Clear search" }).click();
        await expect(
          page.getByRole("combobox", { name: "Filter by tradeshow" }),
        ).toHaveValue(options[1].value);
        await expectDisplayedContacts(page, members, "after Clear search");
        await page
          .getByRole("textbox", { name: "Search attendees" })
          .fill(query);
        await page
          .getByRole("button", { name: "Clear filters", exact: true })
          .click();
        await expect(
          page.getByRole("textbox", { name: "Search attendees" }),
        ).toHaveValue("");
        await expect(
          page.getByRole("combobox", { name: "Filter by tradeshow" }),
        ).toHaveValue("");
        await expect
          .poll(() => new URL(page.url()).searchParams.get("tradeshow") || "")
          .toBe("");
        await expectDisplayedContacts(page, contacts, "after Clear filters");
      });
    });
  });

  for (const condition of [
    "unfiltered",
    "search-only",
    "tradeshow-only",
    "combined",
  ] as const) {
    test(`CDB-ATT-08 First Name sorting under ${condition}`, async () => {
      await inspect(async (page) => {
        await monitorReadOnly(page, async () => {
          const contacts = await resetSearchState(page);
          let expected = contacts;
          if (condition === "search-only") {
            const firstPageSize = (await visibleContactKeys(page)).length;
            const terms = contacts.flatMap((contact) =>
              [contact.first_name, contact.company, contact.city].flatMap(
                (value) => [value?.slice(0, 1), value?.slice(0, 2)],
              ),
            );
            const query = terms.find(
              (term) =>
                term &&
                /^[A-Za-z]{1,2}$/.test(term) &&
                expectedSearch(contacts, term).length > firstPageSize &&
                expectedSearch(contacts, term).length < contacts.length,
            );
            test.skip(
              !query,
              "Blocked: no authorized multi-page search fixture",
            );
            await page
              .getByRole("textbox", { name: "Search attendees" })
              .fill(query!);
            expected = expectedSearch(contacts, query!);
          } else if (
            condition === "tradeshow-only" ||
            condition === "combined"
          ) {
            const options = (await tradeshowOptions(page)).filter(
              (option) => option.value,
            );
            test.skip(
              options.length === 0,
              "Blocked: no enabled tradeshow fixture",
            );
            const option = options
              .map((value) => ({
                value,
                count: contacts.filter((contact) =>
                  contact.tradeshows.includes(value.value),
                ).length,
              }))
              .sort((a, b) => b.count - a.count)[0].value;
            await selectTradeshow(page, option.value);
            expected = contacts.filter((contact) =>
              contact.tradeshows.includes(option.value),
            );
            if (condition === "combined") {
              const query = expected
                .map(
                  (contact) =>
                    contact.company || contact.city || contact.first_name,
                )
                .find(
                  (value) =>
                    value && expectedSearch(expected, value).length > 0,
                );
              test.skip(
                !query,
                "Blocked: no authorized combined search fixture",
              );
              await page
                .getByRole("textbox", { name: "Search attendees" })
                .fill(query!);
              expected = expectedSearch(expected, query!);
            }
          }
          await sortingCycle(page, expected, condition);
        });
      });
    });
  }

  test("CDB-ATT-09-01 to 03 unfiltered pagination boundaries and source reconciliation", async () => {
    await inspect(async (page) => {
      await monitorReadOnly(page, async () => {
        const contacts = await resetSearchState(page);
        test.skip(
          contacts.length === 0,
          "Blocked: no authorized contacts for pagination",
        );
        await verifyPagination(page, contacts, "unfiltered");
      });
    });
  });

  test("CDB-ATT-09-04 filtered pages and search reset for every tradeshow", async () => {
    await inspect(async (page) => {
      await monitorReadOnly(page, async () => {
        const contacts = await resetSearchState(page);
        const options = (await tradeshowOptions(page)).filter(
          (option) => option.value,
        );
        test.skip(
          options.length === 0,
          "Blocked: no enabled nondefault tradeshow options",
        );
        const query = "q".repeat(256);
        expect(expectedSearch(contacts, query)).toHaveLength(0);
        for (const [index, option] of options.entries()) {
          await test.step(`Pagination for dynamic tradeshow ${index + 1}`, async () => {
            await resetSearchState(page);
            await selectTradeshow(page, option.value);
            const members = contacts.filter((contact) =>
              contact.tradeshows.includes(option.value),
            );
            await verifyPagination(page, members, `tradeshow-${index + 1}`);
            // Begin at the final filtered page to verify query-driven page reset.
            for (let pageIndex = 0; pageIndex < 100; pageIndex++) {
              const next = page.getByRole("button", {
                name: "Next page",
                exact: true,
              });
              if (await next.isDisabled()) break;
              await next.click();
              if (pageIndex === 99)
                throw new Error(
                  "Pagination exceeded the bounded 100-page safety limit",
                );
            }
            await page
              .getByRole("textbox", { name: "Search attendees" })
              .fill(query);
            await expect(
              page.locator('button[aria-current="page"]'),
            ).toHaveText("1");
            await expect(
              page.getByText("No attendees found", { exact: true }),
            ).toBeVisible();
            await expect(
              page.getByRole("button", { name: "Previous page", exact: true }),
            ).toBeDisabled();
            await expect(
              page.getByRole("button", { name: "Next page", exact: true }),
            ).toBeDisabled();
            await page.getByRole("button", { name: "Clear search" }).click();
            await expect(
              page.getByRole("combobox", { name: "Filter by tradeshow" }),
            ).toHaveValue(option.value);
            await expect(
              page.locator('button[aria-current="page"]'),
            ).toHaveText("1");
            await expectDisplayedContacts(
              page,
              members,
              `cleared query option ${index + 1}`,
            );
            await selectTradeshow(page, "");
            await expectDisplayedContacts(
              page,
              contacts,
              `default after option ${index + 1}`,
            );
          });
        }
      });
    });
  });

  test("CDB-ATT-09-05 single-page and empty-result boundaries", async () => {
    await inspect(async (page) => {
      await monitorReadOnly(page, async () => {
        const contacts = await resetSearchState(page);
        const firstPageSize = (await visibleContactKeys(page)).length;
        const option = (await tradeshowOptions(page))
          .filter((value) => value.value)
          .find((value) => {
            const count = contacts.filter((contact) =>
              contact.tradeshows.includes(value.value),
            ).length;
            return count > 0 && count <= firstPageSize;
          });
        test.skip(
          !option,
          "Blocked: no authorized single-page tradeshow fixture",
        );
        await selectTradeshow(page, option!.value);
        await verifyPagination(
          page,
          contacts.filter((contact) =>
            contact.tradeshows.includes(option!.value),
          ),
          "single-page",
        );
        const query = "q".repeat(256);
        expect(expectedSearch(contacts, query)).toHaveLength(0);
        await page
          .getByRole("textbox", { name: "Search attendees" })
          .fill(query);
        await expect(
          page.getByText("No attendees found", { exact: true }),
        ).toBeVisible();
        await expect(
          page.getByRole("button", { name: "Previous page", exact: true }),
        ).toBeDisabled();
        await expect(
          page.getByRole("button", { name: "Next page", exact: true }),
        ).toBeDisabled();
        const directory = resolve(
          "projects/cdb/screen_shots",
          process.env.CDB_ATTENDEES_RUN_ID!,
        );
        mkdirSync(directory, { recursive: true });
        await page
          .getByText("No attendees found", { exact: true })
          .screenshot({ path: resolve(directory, "att09-empty-state.png") });
      });
    });
  });

  test("CDB-ATT-05 no-match search and reset", async () => {
    await inspect(async (page) => {
      await loaded(page);
      const search = page.getByRole("textbox", { name: "Search attendees" });
      await test.step(`Search with reproducible marker ${seed}`, async () => {
        await search.fill(seed);
        await expect(
          page.getByText("No attendees found", { exact: true }),
        ).toBeVisible();
        await expect(
          page.getByText(
            "Try another name, email, company, location, or tradeshow.",
            { exact: true },
          ),
        ).toBeVisible();
      });
      await test.step("Clear filters restores list state", async () => {
        await page
          .getByRole("button", { name: "Clear filters", exact: true })
          .click();
        await expect(search).toHaveValue("");
        await expect(
          page.getByRole("combobox", { name: "Filter by tradeshow" }),
        ).toHaveValue("");
        await expect(
          page.getByText("No attendees found", { exact: true }),
        ).toHaveCount(0);
      });
    });
  });

  test("CDB-ATT-10 add form labels and safe cancellation", async () => {
    await inspect(async (page) => {
      await loaded(page);
      const form = await openForm(page);
      for (const label of [
        "First name",
        "Last name",
        "Email",
        "City",
        "State",
        "Country",
      ])
        await expect(form.getByLabel(label, { exact: false })).toBeVisible();
      await expect(
        form.getByRole("button", { name: "Add attendee", exact: true }),
      ).toBeVisible();
      await form.getByRole("button", { name: "Cancel", exact: true }).click();
      await expect(form).toHaveCount(0);
    });
  });

  test("CDB-ATT-11 browser field boundaries (partial; no submission)", async () => {
    await inspect(async (page) => {
      await loaded(page);
      const form = await openForm(page);
      await test.step("Verify observed required and email constraints locally", async () => {
        for (const name of ["first_name", "email"]) {
          const input = form.locator(`input[name="${name}"]`);
          await expect(input).toHaveAttribute("required", "");
          expect(
            await input.evaluate(
              (e: HTMLInputElement) => e.validity.valueMissing,
            ),
          ).toBe(true);
        }
        const email = form.getByLabel("Email", { exact: false });
        await email.fill("invalid-email");
        expect(
          await email.evaluate(
            (e: HTMLInputElement) => e.validity.typeMismatch,
          ),
        ).toBe(true);
      });
      await test.step("Verify DOM limits and typed over-boundary truncation", async () => {
        for (const [name, max] of [
          ["first_name", 100],
          ["last_name", 100],
          ["email", 150],
          ["city", 100],
          ["state", 100],
          ["country", 2],
        ] as const) {
          const input = form.locator(`input[name="${name}"]`);
          await expect(input).toHaveAttribute("maxlength", String(max));
          for (const length of [max - 1, max, max + 1]) {
            await input.fill("");
            await input.pressSequentially("x".repeat(length));
            expect(
              (await input.inputValue()).length,
              `${name} typed length ${length}`,
            ).toBe(Math.min(length, max));
          }
        }
      });
      await form.getByRole("button", { name: "Cancel", exact: true }).click();
    });
  });

  for (const invalidCase of [
    "empty-required",
    "whitespace-name",
    "malformed-email",
    "invalid-country",
  ] as const) {
    test(`CDB-ATT-11 browser prevents ${invalidCase} Save`, async () => {
      await inspect(async (page) => {
        await monitorReadOnly(page, async () => {
          await loaded(page);
          const form = await openForm(page);
          const first = form.locator('input[name="first_name"]');
          const email = form.locator('input[name="email"]');
          const country = form.locator('input[name="country"]');
          await expect(first).toHaveAttribute("required", "");
          await expect(first).toHaveAttribute("pattern", ".*\\S.*");
          await expect(first).toHaveAttribute("maxlength", "100");
          await expect(email).toHaveAttribute("required", "");
          await expect(email).toHaveAttribute("type", "email");
          await expect(email).toHaveAttribute("maxlength", "150");
          await expect(country).toHaveAttribute("pattern", "[A-Za-z]{2}");
          await expect(country).toHaveAttribute("maxlength", "2");

          const marker = Date.now().toString(36);
          const values = {
            first: `QA${marker}`,
            email: `qa-${marker}@test.com`,
            country: "",
          };
          if (invalidCase === "empty-required") {
            values.first = "";
            values.email = "";
          }
          if (invalidCase === "whitespace-name")
            values.first = " ".repeat(2 + (marker.length % 3));
          if (invalidCase === "malformed-email") values.email = `qa-${marker}`;
          if (invalidCase === "invalid-country")
            values.country = `X${marker.length % 10}`;
          await first.fill(values.first);
          await email.fill(values.email);
          await country.fill(values.country);

          const invalidInput =
            invalidCase === "malformed-email"
              ? email
              : invalidCase === "invalid-country"
                ? country
                : first;
          const flag =
            invalidCase === "empty-required"
              ? "valueMissing"
              : invalidCase === "malformed-email"
                ? "typeMismatch"
                : "patternMismatch";
          const validity = await invalidInput.evaluate(
            (input: HTMLInputElement) => ({
              valid: input.validity.valid,
              valueMissing: input.validity.valueMissing,
              typeMismatch: input.validity.typeMismatch,
              patternMismatch: input.validity.patternMismatch,
            }),
          );
          expect(validity.valid).toBe(false);
          expect(validity[flag]).toBe(true);
          if (invalidCase === "empty-required")
            expect(
              await email.evaluate(
                (input: HTMLInputElement) => input.validity.valueMissing,
              ),
            ).toBe(true);

          let contactPosts = 0;
          const onRequest = (request: import("@playwright/test").Request) => {
            if (
              new URL(request.url()).origin === origin &&
              new URL(request.url()).pathname === "/api/contacts" &&
              request.method() !== "GET"
            )
              contactPosts++;
          };
          page.on("request", onRequest);
          const blockedBefore = writeAttempts;
          try {
            await form
              .getByRole("button", { name: "Add attendee", exact: true })
              .click();
            await expect(form).toBeVisible();
            expect(
              (await first.inputValue()) === values.first,
              "First name retained for correction",
            ).toBe(true);
            expect(
              (await email.inputValue()) === values.email,
              "Email retained for correction",
            ).toBe(true);
            expect(
              (await country.inputValue()) === values.country,
              "Country retained for correction",
            ).toBe(true);
            expect(
              await invalidInput.evaluate(
                (input: HTMLInputElement) => input.validity.valid,
              ),
            ).toBe(false);
            expect(contactPosts, "Browser prevented the Save request").toBe(0);
            expect(
              writeAttempts - blockedBefore,
              "Route guard did not need to intercept a write",
            ).toBe(0);
            const directory = resolve(
              "projects/cdb/screen_shots",
              process.env.CDB_ATTENDEES_RUN_ID!,
            );
            mkdirSync(directory, { recursive: true });
            await form.screenshot({
              path: resolve(directory, `att11-${invalidCase}-masked.png`),
              mask: [form.locator("input"), form.locator("select")],
            });
            test
              .info()
              .annotations.push({
                type: "sanitized validation",
                description: `${invalidCase}; field=${invalidCase === "malformed-email" ? "email" : invalidCase === "invalid-country" ? "country" : "first_name"}; flag=${flag}; length=${await invalidInput.inputValue().then((value) => value.length)}; posts=0; blockedWrites=0`,
              });
          } finally {
            page.off("request", onRequest);
          }
          await form
            .getByRole("button", { name: "Cancel", exact: true })
            .click();
          await expect(form).toHaveCount(0);
        });
      });
    });
  }

  test("CDB-ATT-14 existing QA attendee Edit and Cancel safety", async () => {
    await inspect(async (page) => {
      const { body } = await loaded(page);
      const records = body.contacts as Contact[];
      const fixture = verifiedQaContact && records.find(record =>
        record.id === verifiedQaContact!.id &&
        record.email === verifiedQaContact!.email &&
        att13Fields.every(field => record[field] === verifiedQaContact![field]));
      test.skip(
        !fixture,
        "Blocked: no verified automation-created QA attendee is available in this browser worker",
      );
      const contact = fixture!;
      test.skip(
        records.filter(other => other.email === contact.email).length !== 1,
        "Blocked: generated QA email no longer resolves to one attendee",
      );
      test.skip(
        records.filter((other) => contactKey(other) === contactKey(contact))
          .length !== 1,
        "Blocked: QA fixture display fields do not uniquely identify its row",
      );
      const original = JSON.stringify(contact);
      const search = page.getByRole("textbox", { name: "Search attendees" });
      await search.fill(contact.email);
      const row = page.locator("tbody tr").filter({
        has: page.getByRole("button", {
          name: `Edit ${contact.first_name} ${contact.last_name}`,
          exact: true,
        }),
      });
      await expect(row).toHaveCount(1);
      const edit = row.getByRole("button", {
        name: `Edit ${contact.first_name} ${contact.last_name}`,
      });
      await expect(edit).toBeVisible();
      await expect(edit).toBeEnabled();
      await edit.click();
      const form = page
        .locator("form")
        .filter({ has: page.locator('input[name="first_name"]') });
      await expect(form).toBeVisible();
      for (const name of [
        "first_name",
        "last_name",
        "email",
        "city",
        "state",
        "country",
      ] as const)
        expect(
          (await form.locator(`input[name="${name}"]`).inputValue()) ===
            (contact[name] || ""),
          `${name} matches the source record`,
        ).toBe(true);
      expect(
        (await form.locator('select[name="company"]').inputValue()) ===
          (contact.company || ""),
        "Company matches the source record",
      ).toBe(true);
      await form.getByRole("button", { name: "Cancel", exact: true }).click();
      await expect(form).toHaveCount(0);
      await edit.click();
      expect(
        (await form.locator('input[name="email"]').inputValue()) ===
          contact.email,
        "Reopened Edit matches the same QA record",
      ).toBe(true);
      await form.getByRole("button", { name: "Cancel", exact: true }).click();
      const pending = page.waitForResponse(
        (response) =>
          response.request().method() === "GET" &&
          new URL(response.url()).origin === origin &&
          new URL(response.url()).pathname === "/api/contacts",
      );
      await page.reload();
      expect((await pending).status(), "Browser contacts reload status").toBe(200);
      await expect(page.getByRole("heading", { name: "All attendees", exact: true })).toBeVisible();
      const response = await page.context().request.get(`${origin}/api/contacts`, { timeout: 15_000 });
      expect(response.status(), "Fresh authenticated contacts read status").toBe(200);
      const fresh = await response.json();
      expect(Array.isArray(fresh.contacts), "Fresh contacts array").toBe(true);
      expect(
        fresh.contacts.filter((record: Contact) => record.id === contact.id),
      ).toHaveLength(1);
      expect(
        JSON.stringify(
          fresh.contacts.find((record: Contact) => record.id === contact.id),
        ) === original,
        "Fresh read preserves the complete QA record",
      ).toBe(true);
    });
  });

  test("CDB-ATT-15 desktop/mobile layout and resources (partial)", async () => {
    await inspect(async (page) => {
      for (const viewport of [
        { width: 1440, height: 900 },
        { width: 390, height: 844 },
      ]) {
        await test.step(`Inspect ${viewport.width}x${viewport.height}`, async () => {
          await page.setViewportSize(viewport);
          await loaded(page);
          expect(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            "No document overflow",
          ).toBe(true);
          await expect(
            page.getByRole("textbox", { name: "Search attendees" }),
          ).toBeVisible();
          for (const image of await page.locator("img:visible").all()) {
            await expect
              .poll(
                () =>
                  image.evaluate(
                    (e: HTMLImageElement) => e.complete && e.naturalWidth > 0,
                  ),
                { message: "Visible image loads" },
              )
              .toBe(true);
          }
          const form = await openForm(page);
          await expect(
            form.getByRole("button", { name: "Cancel", exact: true }),
          ).toBeVisible();
          expect(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            "No form document overflow",
          ).toBe(true);
          await form
            .getByRole("button", { name: "Cancel", exact: true })
            .click();
        });
      }
    });
  });
});
