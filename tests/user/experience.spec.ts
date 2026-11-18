import { expect, test } from "@playwright/test";

test.describe("Shared marketplace experience", () => {
  test.skip("Keep key marketplace pages usable on desktop and mobile layouts", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/TODO: marketplace URL");

    await expect(page.getByRole("navigation", { name: "TODO: main navigation" })).toBeVisible();
    await expect(page.getByTestId("TODO: search form")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test.skip("Make important controls operable with a keyboard and provide accessible labels", async ({ page }) => {
    await page.goto("/TODO: marketplace URL");
    await page.keyboard.press("Tab");

    await expect(page.getByRole("link", { name: "TODO: first keyboard focus target" })).toBeFocused();
    await expect(page.getByRole("button", { name: "TODO: search" })).toBeVisible();
  });

  test.skip("Show understandable loading, error, and empty states", async ({ page }) => {
    await page.goto("/TODO: marketplace URL");

    // TODO: Trigger or mock the loading and error responses supported by the app.
    await expect(page.getByRole("status")).toContainText("TODO: loading message");
    await expect(page.getByRole("alert")).toContainText("TODO: error message");
    await expect(page.getByTestId("TODO: empty state")).toBeVisible();
  });

  test.skip("Show consistent vehicle details in search results and on the listing page", async ({ page }) => {
    await page.goto("/TODO: marketplace URL");
    const listing = page.getByTestId("TODO: listing card").first();
    const title = await listing.getByTestId("TODO: vehicle title").innerText();
    const price = await listing.getByTestId("TODO: vehicle price").innerText();
    await listing.click();

    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await expect(page.getByTestId("TODO: price")).toHaveText(price);
  });
});
