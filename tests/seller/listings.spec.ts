import { expect, test } from "@playwright/test";

test.describe("Seller listing management", () => {
  test.skip("Create a car listing with required vehicle details and photos", async ({ page }) => {
    // TODO: Sign in using the project's authenticated seller fixture.
    await page.goto("/TODO: create-listing URL");
    await page.getByLabel("TODO: make").selectOption("TODO: make value");
    await page.getByLabel("TODO: model").fill("TODO: model");
    await page.getByLabel("TODO: year").fill("TODO: year");
    await page.getByLabel("TODO: price").fill("TODO: price");
    await page.getByLabel("TODO: mileage").fill("TODO: mileage");
    await page.getByLabel("TODO: description").fill("TODO: description");
    await page.getByLabel("TODO: photos").setInputFiles("TODO: path to image fixture");
    await page.getByRole("button", { name: "TODO: publish listing" }).click();

    await expect(page.getByRole("status")).toContainText("TODO: publication confirmation");
  });

  test.skip("Show validation errors for missing or invalid listing details", async ({ page }) => {
    await page.goto("/TODO: create-listing URL");
    await page.getByLabel("TODO: price").fill("-1");
    await page.getByRole("button", { name: "TODO: publish listing" }).click();

    await expect(page.getByText("TODO: required-field error")).toBeVisible();
    await expect(page.getByText("TODO: invalid-price error")).toBeVisible();
  });

  test.skip("Show a newly created listing in the marketplace", async ({ page }) => {
    // TODO: Create a listing with a unique title using the seller fixture.
    await page.goto("/TODO: marketplace URL");

    await expect(page.getByTestId("TODO: listing card")).toContainText("TODO: unique vehicle title");
  });

  test.skip("Edit an existing listing and show the updated details", async ({ page }) => {
    // TODO: Create or load a listing owned by the authenticated seller.
    await page.goto("/TODO: seller listings URL");
    await page.getByTestId("TODO: listing row").getByRole("link", { name: "TODO: edit" }).click();
    await page.getByLabel("TODO: price").fill("TODO: updated price");
    await page.getByRole("button", { name: "TODO: save changes" }).click();

    await expect(page.getByTestId("TODO: listing price")).toContainText("TODO: updated price");
  });

  test.skip("Remove a listing and ensure it no longer appears in the marketplace", async ({ page }) => {
    // TODO: Create or load a listing owned by the authenticated seller.
    await page.goto("/TODO: seller listings URL");
    await page.getByTestId("TODO: listing row").getByRole("button", { name: "TODO: remove" }).click();
    await page.getByRole("button", { name: "TODO: confirm removal" }).click();

    await expect(page.getByTestId("TODO: listing row")).toHaveCount(0);
    await page.goto("/TODO: marketplace URL");
    await expect(page.getByTestId("TODO: listing card")).not.toContainText("TODO: removed vehicle");
  });

  test.skip("Prevent a seller from editing or removing another seller's listing", async ({ page }) => {
    // TODO: Create the listing as seller A, then authenticate as seller B.
    await page.goto("/TODO: listing edit URL owned by another seller");

    await expect(page.getByText("TODO: access denied message")).toBeVisible();
    await expect(page.getByRole("button", { name: "TODO: save changes" })).toHaveCount(0);
  });
});
