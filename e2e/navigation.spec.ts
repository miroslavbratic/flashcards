import { expect, test } from "@playwright/test";

test("home page links to study, quiz, and statistics", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Welcome" })).toBeVisible();

  await page.getByRole("link", { name: /Study Mode/ }).click();
  await expect(page).toHaveURL(/\/study$/);
  await expect(
    page.getByRole("heading", { name: "Category selection" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Spanish Flashcards" }).click();
  await expect(page).toHaveURL(/\/$/);

  await page.getByRole("link", { name: /Quiz Mode/ }).click();
  await expect(page).toHaveURL(/\/quiz$/);
  await expect(
    page.getByRole("heading", { name: "Quiz category selection" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL(/\/$/);

  await page.getByRole("link", { name: /Stats Page/ }).click();
  await expect(page).toHaveURL(/\/stats$/);
  await expect(page.getByRole("heading", { name: "Statistics" })).toBeVisible();
});
