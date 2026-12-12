import { expect, test } from "@playwright/test";

test.describe("Account access", () => {
  test("Display the login form", async ({ page }) => {
    const response = await page.goto("/en-lt/login");

    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(/\/en-lt\/login\/?$/);
    await expect(page.getByLabel("UserName")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
    await expect(page.getByRole("button", { name: "Login", exact: true })).toBeVisible();
  });

  test.skip("Show an error for invalid credentials", async ({ page }) => {
    await page.goto("/TODO: sign-in URL");
    await page.getByLabel("TODO: email").fill("invalid@example.test");
    await page.getByLabel("TODO: password").fill("invalid-password");
    await page.getByRole("button", { name: "TODO: sign in" }).click();

    await expect(page.getByRole("alert")).toContainText("TODO: invalid credentials message");
  });

  test.skip("Require mandatory fields when signing in", async ({ page }) => {
    await page.goto("/TODO: sign-in URL");
    await page.getByRole("button", { name: "TODO: sign in" }).click();

    await expect(page.getByText("TODO: email required message")).toBeVisible();
    await expect(page.getByText("TODO: password required message")).toBeVisible();
  });
});
