import { test, expect } from '@playwright/test';


  test.describe('Список рецептів', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Перша картка списку рецептів видима', async ({ page }) => {
    const recipeCards = page.locator('article');
    
    await expect(recipeCards).not.toHaveCount(0);

    await expect(recipeCards.first()).toBeVisible(); // Використовуємо first(),бо за умовою тесту важлива саме перша картка.
  });

  test('вибір категорії активує Reset filters', async ({ page }) => {
    const resetButton = page.locator('[data-testid="Reset filters button"]');
    const categoryFilter = page.locator('[data-testid="Category dropdown filter"]');
    // Локатори Reset filters і Category знайдені через DevTools.
    
    await page.getByRole('button', { name: 'Filters' }).click();
    await expect(resetButton).toBeDisabled();

    await categoryFilter.click();
    await page.getByRole('option', { name: 'Dessert' }).click();

    await expect(resetButton).toBeEnabled();
  });

  test('Відкриття рецепта Madeira Cake', async ({ page }) => {
    const recipeCard = page.locator('article').filter({ hasText: 'Madeira Cake' });

    await recipeCard.getByRole('button', { name: 'Learn more' }).click();

    await expect(page).toHaveURL(/\/recipes\/\d+$/);
  });
});