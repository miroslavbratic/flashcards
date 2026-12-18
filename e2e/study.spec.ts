import { expect, test } from "@playwright/test";

test("study mode lists every category and opens the matching deck", async ({
  page,
}) => {
  await page.goto("/study");

  await expect(page.getByRole("link", { name: /Animals/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Food/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Verbs/ })).toBeVisible();

  await page.getByRole("link", { name: /Food/ }).click();

  await expect(page).toHaveURL(/\/study\/food$/);
  await expect(page.getByRole("heading", { name: "Food" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Spanish word: la manzana/ }),
  ).toBeVisible();
});

test("flashcard shows Spanish first and flips to English", async ({ page }) => {
  await page.goto("/study/animals");

  const card = page.getByRole("button", { name: /Spanish word: el gato/ });
  await expect(card).toBeVisible();
  await expect(card).not.toHaveClass(/is-flipped/);
  await expect(card.locator(".flashcard-front")).toContainText("el gato");
  await expect(card.locator(".flashcard-back")).toContainText("the cat");
  await expect(card.locator(".flashcard-back")).toHaveAttribute(
    "aria-hidden",
    "true",
  );

  await card.click();

  const flipped = page.getByRole("button", {
    name: /English translation: the cat/,
  });
  await expect(flipped).toBeVisible();
  await expect(flipped).toHaveClass(/is-flipped/);
  await expect(flipped.locator(".flashcard-front")).toHaveAttribute(
    "aria-hidden",
    "true",
  );

  await flipped.click();

  await expect(
    page.getByRole("button", { name: /Spanish word: el gato/ }),
  ).toBeVisible();
  await expect(page.locator(".flashcard")).not.toHaveClass(/is-flipped/);
});

test("an unknown study category returns to category selection", async ({
  page,
}) => {
  await page.goto("/study/planets");

  await expect(page).toHaveURL(/\/study$/);
  await expect(
    page.getByRole("heading", { name: "Category selection" }),
  ).toBeVisible();
});
