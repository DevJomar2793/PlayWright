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
  await page.getByRole("button", { name: "Log in " }).click();
  await page.getByText("Seller Account").click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("link", { name: "Create a LOT" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.locator('[id="92384"]').check();
  await page
    .getByRole("button", { name: "Specify LOT Terms and Post on" })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Create a LOT" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Save and Go to Term Sheet" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.locator("#bidstarts").click();
  await page.getByRole("link", { name: "17" }).click();
  await page.locator("#dp1797495842414").click();
  await page.getByRole("link", { name: "18" }).click();
  await page.getByText("Unit Bid").click();
  await page.getByRole("checkbox", { name: "Unit Bid" }).check();
  await page.getByText("Assay Bid").click();
  await page.getByRole("checkbox", { name: "Assay Bid" }).check();
  await page.getByText("% Payment w/ Executed BL").click();
  await page
    .getByRole("checkbox", { name: "% Payment w/ Executed BL" })
    .check();
  await page.getByText("80% Payment w/ EBL - 20%").click();
  await page
    .getByRole("checkbox", { name: "80% Payment w/ EBL - 20%" })
    .check();
  await page.getByText("Paid by Seller").click();
  await page.getByRole("radio", { name: "Paid by Seller" }).check();
  await page.getByText("Normal Business Hours").click();
  await page.getByRole("radio", { name: "Normal Business Hours" }).check();
  await page.getByText("Seller will assist").click();
  await page.getByRole("radio", { name: "Seller will assist" }).check();
  await page.getByText("Seller Requires use of").click();
  await page.getByRole("checkbox", { name: "Seller Requires use of" }).check();
  await page.getByText("Buyer Inspects at Seller's").click();
  await page
    .getByRole("checkbox", { name: "Buyer Inspects at Seller's" })
    .check();
  await page
    .getByRole("checkbox", { name: "Please Click Here if you have" })
    .check();
  await page.getByRole("textbox").nth(4).click();
  await page.getByRole("textbox").nth(4).fill("Test");
  await page.locator('input[name="seal_input"]').click();
  await page.locator('input[name="seal_input"]').fill("01");
  await page.locator('input[name="gbw_input"]').click();
  await page.locator('input[name="gbw_input"]').fill("N/A1");
  await page.locator('input[name="tbw_input"]').click();
  await page.locator('input[name="tbw_input"]').fill("1N/A");
  await page.locator('input[name="bresam"]').click();
  await page.locator('input[name="bresam"]').fill("2000");
  await page.getByRole("button", { name: "Offer This LOT For Sale" }).click();
  await expect(
    page.getByRole("checkbox", { name: "I confirm I have read and" }),
  ).toBeVisible();
  await page
    .locator("#dv-confirm-wv")
    .getByText("I confirm I have read and")
    .click();
  await page
    .getByRole("checkbox", { name: "I confirm I have read and" })
    .check();
  await page.getByRole("button", { name: "Proceed" }).click();
  await expect(
    page.getByRole("dialog", { name: "Offer LOT For Sale" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Offer for Sale" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await page.getByText("(FOR SALE)").click();
});
