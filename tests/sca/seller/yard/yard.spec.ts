import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://www-test.scrapcatapp.com/");
  await expect(
    page.getByRole("link", { name: "See How ScrapCATapp Works!" }),
  ).toBeVisible();
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("qa-jomar");
  await page.getByRole("textbox", { name: "Username" }).press("Tab");
  await page.getByRole("textbox", { name: "UserPasswordname" }).fill("@");
  await page.getByText("Contact Us Log in").click();
  await page.getByRole("button", { name: "Log in " }).click();
  await page.getByText("Seller Account").click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("link", { name: "Add/Edit Yard Info" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("link", { name: "Create Yard" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("textbox", { name: "Enter Zip Code" }).click();
  await page.getByRole("textbox", { name: "Enter Zip Code" }).fill("75201");
  await page.getByRole("button", { name: "Add Yard" }).click();
});
