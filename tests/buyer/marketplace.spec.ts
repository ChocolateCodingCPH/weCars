import { expect, test } from "@playwright/test";

test.describe("Buyer marketplace journey", () => {
  test.skip("Search by make and model and show matching car listings", async ({ page }) => {
    await page.goto("/en-lt/");
    await page.getByLabel("TODO: make").selectOption("TODO: make value");
    await page.getByLabel("TODO: model").selectOption("TODO: model value");
    await page.getByRole("button", { name: "TODO: search" }).click();

    await expect(page.getByTestId("TODO: search results")).toContainText("TODO: expected model");
  });

  test.skip("Filter and sort listings by price, year, mileage, fuel, and location", async ({ page }) => {
    await page.goto("/en-lt/");
    await page.getByLabel("TODO: minimum price").fill("TODO");
    await page.getByLabel("TODO: maximum price").fill("TODO");
    await page.getByLabel("TODO: year").selectOption("TODO");
    await page.getByLabel("TODO: maximum mileage").fill("TODO");
    await page.getByLabel("TODO: fuel type").selectOption("TODO");
    await page.getByLabel("TODO: location").fill("TODO");
    await page.getByRole("button", { name: "TODO: apply filters" }).click();
    await page.getByLabel("TODO: sort results").selectOption("TODO");

    await expect(page.getByTestId("TODO: search results")).toBeVisible();
    await expect(page.getByTestId("TODO: listing card")).toContainText("TODO: expected filtered value");
  });

  test.skip("Show an empty state and allow filters to be reset when there are no matches", async ({ page }) => {
    await page.goto("/en-lt/");
    await page.getByLabel("TODO: make").selectOption("TODO: make with no matches");
    await page.getByRole("button", { name: "TODO: search" }).click();

    await expect(page.getByTestId("TODO: empty state")).toBeVisible();
    await page.getByRole("button", { name: "TODO: reset filters" }).click();
    await expect(page.getByLabel("TODO: make")).toHaveValue("");
  });

  test.skip("Open a listing and show its vehicle details, price, photos, and seller information", async ({ page }) => {
    await page.goto("/en-lt/");
    await page.getByTestId("TODO: listing card").first().click();

    await expect(page.getByRole("heading", { name: "TODO: vehicle title" })).toBeVisible();
    await expect(page.getByTestId("TODO: price")).toContainText("TODO: expected price");
    await expect(page.getByTestId("TODO: vehicle specifications")).toContainText("TODO: expected specification");
    await expect(page.getByTestId("TODO: listing photos").getByRole("img").first()).toBeVisible();
    await expect(page.getByTestId("TODO: seller information")).toBeVisible();
  });

  test.skip("Submit a valid inquiry to a seller and show confirmation", async ({ page }) => {
    await page.goto("/TODO: listing URL");
    await page.getByLabel("TODO: name").fill("Test Buyer");
    await page.getByLabel("TODO: email").fill("buyer@example.test");
    await page.getByLabel("TODO: message").fill("I would like to know more about this car.");
    await page.getByRole("button", { name: "TODO: send inquiry" }).click();

    await expect(page.getByRole("status")).toContainText("TODO: confirmation");
  });

  test.skip("Show validation errors when seller inquiry fields are missing or invalid", async ({ page }) => {
    await page.goto("/TODO: listing URL");
    await page.getByLabel("TODO: email").fill("not-an-email");
    await page.getByRole("button", { name: "TODO: send inquiry" }).click();

    await expect(page.getByText("TODO: required-field error")).toBeVisible();
    await expect(page.getByText("TODO: invalid-email error")).toBeVisible();
  });

  test.skip("Save a listing as a signed-in buyer and retain it in favorites", async ({ page }) => {
    // TODO: Sign in using the project's authenticated buyer fixture.
    await page.goto("/TODO: listing URL");
    await page.getByRole("button", { name: "TODO: save listing" }).click();
    await expect(page.getByRole("button", { name: "TODO: remove from saved listings" })).toBeVisible();

    await page.goto("/TODO: favorites URL");
    await expect(page.getByTestId("TODO: listing card")).toContainText("TODO: saved vehicle");
  });
});
