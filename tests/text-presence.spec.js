import { test, expect } from '@playwright/test';

test('Text presence', async ({ page }) => {
  await test.step('Шаг 1. Открываем Food.ru', async () => {
    await page.goto('/');
  });
  await test.step('Шаг 2. Проверяем заголовок сайта', async () => {
    await expect(page).toHaveTitle(/Food\.ru/);
  });
  await test.step('Шаг 3. Проверяем ссылку в шапке и переходим в «Рецепты»', async () => {
    const link = page.locator('a[href="/recipes"]').first();
    await expect(link).toContainText('Рецепты');
    await link.click();
    await expect(page).toHaveURL(/\/recipes/);
  });
});
