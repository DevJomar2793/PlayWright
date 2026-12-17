import { expect, test, type Page, type Request } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const issue = "Delete a Single Unit";
const recorded = {
  box: "asdas",
  sic: "1111",
  company: "Test Company",
  name: "Test Name",
  email: "Test@email.com",
  phone: "(532) 423-42343",
  notes: "Test Text",
};
const fields = [
  "issue",
  "box-number",
  "sic",
  "company",
  "name",
  "email",
  "masknumber",
  "notes",
];

const scaBaseURL = process.env.SCA_BASE_URL?.trim();
test.skip(!scaBaseURL, "Blocked: missing SCA_BASE_URL");
test.use({ baseURL: scaBaseURL });

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status === testInfo.expectedStatus || page.isClosed()) return;
  const runId = process.env.SCA_INVENTORY_HELP_RUN_ID;
  if (!runId) return;
  const directory = path.resolve(
    __dirname,
    "../../../projects/sca/screen_shots",
    runId,
  );
  await mkdir(directory, { recursive: true });
  const name = `${testInfo.project.name}-${testInfo.title.match(/SCA-IH-\d+/)?.[0] ?? "case"}-${randomUUID().slice(0, 8)}.png`;
  const file = path.join(directory, name);
  await page.screenshot({ path: file, fullPage: true });
  await testInfo.attach("failure screenshot", {
    path: file,
    contentType: "image/png",
  });
});

async function openForm(page: Page) {
  const response = await page.goto("/inventory-help");
  await expect(
    page.getByRole("heading", { name: "Inventory Help" }),
  ).toBeVisible();
  // Rocket Loader can show the form before its delegated submit handler is registered.
  await expect.poll(() => page.evaluate(() => {
    const jquery = (window as any).jQuery;
    return Boolean(jquery?._data(document, "events")?.click?.some(
      (handler: { selector?: string }) => handler.selector === ".contact-form button",
    ));
  })).toBe(true);
  return response;
}

async function fillRecordedFlow(page: Page) {
  await page.locator("#issue").selectOption(issue);
  for (const [id, value] of [
    ["box-number", recorded.box],
    ["sic", recorded.sic],
    ["company", recorded.company],
    ["name", recorded.name],
  ]) {
    await page.locator(`#${id}`).click();
    await page.locator(`#${id}`).fill(value);
  }
  await page.locator("#name").press("Tab");
  await expect(page.locator("#email")).toBeFocused();
  await page.locator("#email").fill(recorded.email);
  await page.locator("#email").press("Tab");
  await expect(page.locator("#masknumber")).toBeFocused();
  await page.locator("#masknumber").fill(recorded.phone);
  await page.locator("#notes").click({ modifiers: ["Shift"] });
  await page.locator("#notes").fill(recorded.notes);
}

function observeFormPosts(page: Page) {
  const posts: string[] = [];
  const listener = (request: Request) => {
    const url = new URL(request.url());
    if (
      request.method() === "POST" &&
      url.origin === new URL(page.url()).origin &&
      !url.pathname.startsWith("/cdn-cgi/")
    )
      posts.push(url.pathname);
  };
  page.on("request", listener);
  return posts;
}

const dialogFor = (page: Page) =>
  page.getByRole("dialog", { name: "Inventory Help" });

test("SCA-IH-01 public Inventory Help page and form load", async ({ page }) => {
  const response = await openForm(page);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\/inventory-help$/);
  await expect(page).toHaveTitle("Talk to us! - Inventory Help");
  for (const id of fields) {
    await expect(page.locator(`#${id}`)).toBeVisible();
    await expect(page.locator(`#${id}`)).toBeEnabled();
  }
  await expect(
    page.getByRole("button", { name: "Submit Message" }),
  ).toBeEnabled();
});

test("SCA-IH-02 recorded field sequence retains and masks values", async ({
  page,
}) => {
  await openForm(page);
  await fillRecordedFlow(page);
  for (const [id, value] of [
    ["issue", issue],
    ["box-number", recorded.box],
    ["company", recorded.company],
    ["name", recorded.name],
    ["email", recorded.email],
    ["notes", recorded.notes],
  ])
    await expect(page.locator(`#${id}`)).toHaveValue(value);
  const sic = await page.locator("#sic").inputValue();
  const phone = await page.locator("#masknumber").inputValue();
  expect(sic).not.toBe("");
  expect(phone).not.toBe("");
  test
    .info()
    .annotations.push({
      type: "mask observation",
      description: `SIC=${sic}; phone=${phone}`,
    });
});

test("SCA-IH-03 first submit opens confirmation without a form POST", async ({
  page,
}) => {
  await openForm(page);
  await fillRecordedFlow(page);
  const posts = observeFormPosts(page);
  await page.getByRole("button", { name: "Submit Message" }).click();
  await expect(dialogFor(page)).toBeVisible();
  await expect(dialogFor(page)).toContainText(
    "You are about to submit the following information.",
  );
  await expect(
    dialogFor(page).getByRole("button", { name: "Cancel" }),
  ).toBeVisible();
  await expect(
    dialogFor(page).getByRole("button", { name: "Submit", exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/inventory-help$/);
  expect(posts).toEqual([]);
});

test("SCA-IH-04 Cancel preserves form values without a form POST", async ({
  page,
}) => {
  await openForm(page);
  await fillRecordedFlow(page);
  const selector = fields.map((id) => `#${id}`).join(",");
  const before = await page
    .locator(selector)
    .evaluateAll((items) =>
      items.map((item) => (item as HTMLInputElement).value),
    );
  const posts = observeFormPosts(page);
  await page.getByRole("button", { name: "Submit Message" }).click();
  await dialogFor(page).getByRole("button", { name: "Cancel" }).click();
  await expect(dialogFor(page)).toBeHidden();
  await expect(page).toHaveURL(/\/inventory-help$/);
  const after = await page
    .locator(selector)
    .evaluateAll((items) =>
      items.map((item) => (item as HTMLInputElement).value),
    );
  expect(after).toEqual(before);
  expect(posts).toEqual([]);
});

for (const missing of [
  "all",
  "issue",
  "box",
  "email",
  "phone",
  "invalid email",
] as const) {
  test(`SCA-IH-05 validation observation: ${missing}`, async ({ page }) => {
    await openForm(page);
    if (missing !== "all") {
      if (missing !== "issue") await page.locator("#issue").selectOption(issue);
      if (missing !== "box") await page.locator("#box-number").fill("12345");
      if (missing !== "email")
        await page
          .locator("#email")
          .fill(
            missing === "invalid email" ? "not-an-email" : "qa@example.invalid",
          );
      if (missing !== "phone")
        await page.locator("#masknumber").fill("(532) 423-4234");
    }
    const posts = observeFormPosts(page);
    await page.getByRole("button", { name: "Submit Message" }).click();
    const feedback = await page
      .locator('.error,.invalid-feedback,[role="alert"]')
      .filter({ visible: true })
      .allTextContents();
    test.info().annotations.push({
      type: "validation observation",
      description: `${missing}: dialog=${await dialogFor(page).isVisible()}; feedback=${
        feedback
          .map((s) => s.trim())
          .filter(Boolean)
          .join(" | ") || "(none)"
      }`,
    });
    await expect(page).toHaveURL(/\/inventory-help$/);
    expect(posts).toEqual([]);
  });
}

for (const { box, canSave } of [
  { box: "QA01", canSave: false },
  { box: "QA012", canSave: true },
  { box: "QA0123", canSave: false },
  { box: "asdas", canSave: true },
]) {
  test(`SCA-IH-06 box boundary: ${box}`, async ({ page }) => {
    await openForm(page);
    await page.locator("#issue").selectOption("Other");
    await page.locator("#box-number").fill(box);
    const stored = await page.locator("#box-number").inputValue();
    await page.locator("#email").fill("qa@example.invalid");
    await page.locator("#masknumber").fill("(532) 423-4234");
    await page.locator("#notes").fill("SCA-IH-06 synthetic boundary check");
    const saves: Request[] = [];
    page.on("request", (request) => {
      if (request.method() === "POST" && new URL(request.url()).pathname === "/api/v1/store-inventory-help") {
        saves.push(request);
      }
    });

    await page.getByRole("button", { name: "Submit Message" }).click();
    test.info().annotations.push({
      type: "box boundary",
      description: `entered=${box}; stored=${stored}; confirmation=${await dialogFor(page).isVisible()}`,
    });

    if (!canSave && !(await dialogFor(page).isVisible())) {
      expect(saves, "invalid box length must not send a save request").toEqual([]);
      return;
    }

    await expect(dialogFor(page)).toBeVisible();
    const saveResponsePromise = page.waitForResponse(
      (response) =>
        response.request().method() === "POST" &&
        new URL(response.url()).pathname === "/api/v1/store-inventory-help",
      { timeout: 60_000 },
    );
    await dialogFor(page).getByRole("button", { name: "Submit", exact: true }).click();
    const saveResponse = await saveResponsePromise;
    const saveBody = await saveResponse.json();
    expect(saves).toHaveLength(1);
    const saved = saveResponse.status() === 200 && saveBody.status === 200;

    if (!canSave) {
      expect(saved, `a ${box.length}-character Box attempt must not be saved`).toBe(false);
      return;
    }

    expect(stored).toBe(box);
    expect(saveResponse.status()).toBe(200);
    expect(saveBody.status).toBe(200);
    await expect(dialogFor(page)).toContainText("Message successfully sent!");
  });
}

for (const sample of [
  { label: "recorded overflow", sic: recorded.sic, phone: recorded.phone },
  { label: "apparent mask length", sic: "111", phone: "(532) 423-4234" },
]) {
  test(`SCA-IH-07 SIC and phone masks are stable after blur: ${sample.label}`, async ({
    page,
  }) => {
    await openForm(page);
    await page.locator("#sic").fill(sample.sic);
    await page.locator("#masknumber").fill(sample.phone);
    const sic = await page.locator("#sic").inputValue();
    const phone = await page.locator("#masknumber").inputValue();
    await page.locator("#notes").click();
    await expect(page.locator("#sic")).toHaveValue(sic);
    await expect(page.locator("#masknumber")).toHaveValue(phone);
    test
      .info()
      .annotations.push({
        type: "mask observation",
        description: `${sample.label}: SIC=${sic}; phone=${phone}`,
      });
  });
}

test("SCA-IH-08 optional SIC and other fields can be empty at confirmation", async ({
  page,
}) => {
  await openForm(page);
  await page.locator("#issue").selectOption(issue);
  await page.locator("#box-number").fill("12345");
  await page.locator("#email").fill("qa@example.invalid");
  await page.locator("#masknumber").fill("(532) 423-4234");
  await expect(page.locator("#sic")).toBeEmpty();
  const posts = observeFormPosts(page);
  await page.getByRole("button", { name: "Submit Message" }).click();
  await expect(dialogFor(page)).toBeVisible();
  await dialogFor(page).getByRole("button", { name: "Cancel" }).click();
  for (const id of ["sic", "company", "name", "notes"])
    await expect(page.locator(`#${id}`)).toBeEmpty();
  await page.locator("#notes").click({ modifiers: ["Shift"] });
  await page.locator("#notes").fill(recorded.notes);
  await page.getByRole("button", { name: "Submit Message" }).click();
  await expect(dialogFor(page)).toBeVisible();
  await dialogFor(page).getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator("#sic")).toBeEmpty();
  await expect(page.locator("#notes")).toHaveValue(recorded.notes);
  expect(posts).toEqual([]);
});

test("SCA-IH-09 form fields and logo have accessible names", async ({
  page,
}) => {
  await openForm(page);
  for (const [id, name] of [
    ["issue", "Issue"],
    ["box-number", "5 Digit Box #"],
    ["sic", "Unit SIC #"],
    ["company", "Company"],
    ["name", "Name"],
    ["email", "Email Address"],
    ["masknumber", "Contact Number"],
    ["notes", "Notes"],
  ]) {
    const snapshot = await page.locator(`#${id}`).ariaSnapshot();
    expect.soft(snapshot, `${id} accessible name`).toContain(`"${name}"`);
  }
  const logoSnapshot = await page.locator('a[href="/"]').first().ariaSnapshot();
  expect
    .soft(logoSnapshot, "logo link accessible name")
    .toContain("ScrapCATapp");
  await page.locator("#name").click();
  await page.keyboard.press("Tab");
  await expect(page.locator("#email")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("#masknumber")).toBeFocused();
});

test("SCA-IH-10 mobile form and images fit the viewport @mobile", async ({
  page,
}) => {
  await openForm(page);
  await page.locator("#issue").selectOption(issue);
  const layout = await page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    images: [...document.images]
      .filter((image) => image.getClientRects().length)
      .map((image) => ({
        loaded: image.complete && image.naturalWidth > 0,
        naturalRatio: image.naturalWidth / image.naturalHeight,
        boxRatio:
          image.getBoundingClientRect().width /
          image.getBoundingClientRect().height,
      })),
  }));
  expect(layout.document).toBeLessThanOrEqual(layout.viewport);
  expect(layout.images.length).toBeGreaterThan(0);
  for (const image of layout.images) {
    expect(image.loaded).toBe(true);
    expect(
      Math.abs(image.naturalRatio - image.boxRatio) / image.naturalRatio,
    ).toBeLessThan(0.05);
  }
  for (const id of fields) {
    const control = page.locator(`#${id}`);
    await expect(control).toBeVisible();
    const box = await control.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(layout.viewport + 1);
  }
  await expect(page.locator("#issue")).toHaveValue(issue);
  await expect(
    page.getByRole("button", { name: "Submit Message" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Inventory Help Instruction" }),
  ).toBeVisible();
  await expect(page.getByText("ScrapCATapp Admin")).toBeVisible();
});

test("SCA-IH-11 form journey has no page errors or failed resources", async ({
  page,
}) => {
  const errors: string[] = [];
  const failed: string[] = [];
  const warnings: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("requestfailed", (request) =>
    failed.push(new URL(request.url()).pathname),
  );
  page.on("console", (message) => {
    if (message.type() === "warning") warnings.push(message.text());
  });
  await openForm(page);
  await fillRecordedFlow(page);
  await page.getByRole("button", { name: "Submit Message" }).click();
  await expect(dialogFor(page)).toBeVisible();
  await dialogFor(page).getByRole("button", { name: "Cancel" }).click();
  await expect(dialogFor(page)).toBeHidden();
  expect(errors, "uncaught page errors").toEqual([]);
  expect(failed, "failed resource requests").toEqual([]);
  expect(warnings, "browser console warnings").toEqual([]);
});
