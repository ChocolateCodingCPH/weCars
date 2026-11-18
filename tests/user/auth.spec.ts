import { expect, test } from "@playwright/test";

test.describe("Account access", () => {
  test.skip("Sign in with valid credentials", async ({ page }) => {
    await page.goto("/TODO: sign-in URL");
    await page.getByLabel("TODO: email").fill("TODO: valid test account email");
    await page.getByLabel("TODO: password").fill("TODO: valid test account password");
    await page.getByRole("button", { name: "TODO: sign in" }).click();

    await expect(page).toHaveURL(/TODO: signed-in URL pattern/);
    await expect(page.getByRole("button", { name: "TODO: account menu" })).toBeVisible();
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
