import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://www-test.scrapcatapp.com/");
  await expect(
    page.getByRole("link", { name: "See How ScrapCATapp Works!" }),
  ).toBeVisible();
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).press("Tab");
  await page
    .getByRole("textbox", { name: "UserPasswordname" })
    .press("CapsLock");
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("qa-jomar");
  await page.getByRole("textbox", { name: "Username" }).press("Tab");
  await page.getByRole("textbox", { name: "UserPasswordname" }).fill("@");
  await page.getByRole("button", { name: "Log in " }).click();
  await page.getByText("Seller Account").click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("link", { name: "Create a LOT" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.locator('[id="93740"]').check();
  await page
    .getByRole("button", { name: "Specify LOT Terms and Post on" })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Create a LOT" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Save and Go to Term Sheet" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page
    .getByRole("button", { name: "( Click Here for More Options" })
    .click();
  await expect(
    page.getByRole("link", { name: "View My LOTs", exact: true }),
  ).toBeVisible();
  await page.getByRole("listitem").filter({ hasText: "Cancel LOT" }).click();
  await expect(page.getByRole("dialog", { name: "Cancel LOT" })).toBeVisible();
  await page
    .locator("form > .note-editor > .note-editing-area > .note-editable")
    .click();
  await page
    .locator("form > .note-editor > .note-editing-area > .note-editable")
    .fill("test﻿\n");
  await page.getByRole("button", { name: "Cancel LOT" }).click();
  await expect(page.getByRole("button", { name: "OK" })).toBeVisible();
  await page.getByRole("dialog", { name: "Cancel LOT" }).click();
  await page.getByRole("button", { name: "OK" }).click();
});
