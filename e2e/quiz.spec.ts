import { expect, test } from "@playwright/test";

test("quiz mode lists every category and opens that quiz", async ({ page }) => {
  await page.goto("/quiz");

  await expect(page.getByRole("link", { name: /Animals/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Food/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Verbs/ })).toBeVisible();

  await page.getByRole("link", { name: /Verbs/ }).click();

  await expect(page).toHaveURL(/\/quiz\/verbs$/);
  await expect(page.getByRole("heading", { name: "Verbs" })).toBeVisible();
  await expect(page.getByText("4 cards selected. Quiz session UI comes next.")).toBeVisible();
  await expect(page.getByRole("button")).toHaveCount(0);
});

test("an unknown quiz category returns to category selection", async ({
  page,
}) => {
  await page.goto("/quiz/planets");

  await expect(page).toHaveURL(/\/quiz$/);
  await expect(
    page.getByRole("heading", { name: "Quiz category selection" }),
  ).toBeVisible();
});
