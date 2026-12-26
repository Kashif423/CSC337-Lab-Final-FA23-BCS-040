import { test, expect } from "@playwright/test";
test("student can log in and create a loan", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Username").fill("student1");
  await page.getByLabel("Password").fill("pass1234");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "My loans" })).toBeVisible();
  await expect(page.getByText("Loading loans…")).toBeHidden();
  const before = await page.locator("main ul li").count();
  await page.getByLabel("Equipment ID").fill("1");
  await page.getByLabel("Quantity").fill("1");
  const responsePromise = page.waitForResponse(response => response.url().endsWith("/api/backend/api/loans") && response.request().method() === "POST");
  await page.getByRole("button", { name: "Create booking" }).click();
  expect((await responsePromise).status()).toBe(201);
  await expect(page.locator("main ul li")).toHaveCount(before + 1);
  await expect(page.locator("main ul li").first()).toContainText("Laptop");
});

