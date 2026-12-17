import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.getByRole("link", { name: "Edit Workers" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("button", { name: "Add Worker" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("textbox", { name: "Last Name" }).click();
  await page.getByRole("textbox", { name: "Last Name" }).fill("test");
  await page.getByRole("textbox", { name: "First Name" }).click();
  await page.getByRole("textbox", { name: "First Name" }).fill("test");
  await page.getByRole("textbox", { name: "User Name" }).click();
  await page
    .getByRole("textbox", { name: "User Name" })
    .fill("QA-Jomar-test-worker");
  await page.getByRole("textbox", { name: "E-mail Address" }).click();
  await page
    .getByRole("textbox", { name: "E-mail Address" })
    .fill("test@gmail.com");
  await page.getByRole("textbox", { name: "E-mail Address" }).press("Tab");
  await page.getByRole("textbox", { name: "Password" }).fill("1234555");
  await page.getByRole("textbox", { name: "Mobile Number" }).click();
  await page.getByRole("textbox", { name: "Last Name" }).click();
  await page.getByRole("textbox", { name: "Last Name" }).fill("test-lastanme");
  await page.getByRole("textbox", { name: "First Name" }).click();
  await page.getByRole("textbox", { name: "First Name" }).fill("test-lastname");
  await page.getByRole("button", { name: "Save Worker Info" }).click();
  await expect(page.getByRole("dialog", { name: "ERROR!" })).toBeVisible();
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("textbox", { name: "User Name" }).click();
  await page
    .getByRole("textbox", { name: "User Name" })
    .fill("QA-Jomar-test-worker12345");
  await page.getByRole("button", { name: "Save Worker Info" }).click();
  await expect(page.getByRole("dialog", { name: "ERROR!" })).toBeVisible();
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("textbox", { name: "E-mail Address" }).click();
  await page.getByRole("textbox", { name: "E-mail Address" }).click();
  await page
    .getByRole("textbox", { name: "E-mail Address" })
    .fill("test12344444555@gmail.com");
  await page.getByRole("button", { name: "Save Worker Info" }).click();
});
