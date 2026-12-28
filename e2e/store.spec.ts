// oxlint-disable max-lines-per-function
import { expect, test } from '@playwright/test';

const mockProducts = [
  {
    id: 1,
    title: 'Fjallraven Backpack',
    price: 109.95,
    description: 'Everyday pack',
    category: "men's clothing",
    image: 'https://example.com/backpack.png',
  },
  {
    id: 2,
    title: 'Running Shoes',
    price: 79.5,
    description: 'Lightweight trainers',
    category: 'footwear',
    image: 'https://example.com/shoes.png',
  },
];

test.describe('Storefront E2E journeys', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/products', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProducts),
      });
    });
  });

  test('adds a product to the cart', async ({ page }) => {
    await page.goto('/');
    const firstCard = page.locator('.products__list--success__card').first();

    await firstCard.getByRole('button', { name: /add to cart/i }).click();

    await expect(firstCard.getByRole('button', { name: /remove from cart/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /your cart/i })).toBeVisible();
    await expect(page.getByText('1 items')).toBeVisible();
  });

  test('changes item quantity in the cart and updates totals', async ({ page }) => {
    await page.goto('/');
    await page
      .locator('.products__list--success__card')
      .first()
      .getByRole('button', { name: /add to cart/i })
      .click();

    await page.getByRole('button', { name: /increment product: fjallraven backpack/i }).click();
    await page.getByRole('button', { name: /increment product: fjallraven backpack/i }).click();

    await expect(page.getByText('3 items')).toBeVisible();
    await expect(page.getByRole('heading', { name: '$329.85' }).last()).toBeVisible();

    await page.getByRole('button', { name: /decrement product: fjallraven backpack/i }).click();

    await expect(page.getByText('2 items').last()).toBeVisible();
    await expect(page.getByText('$219.90').last()).toBeVisible();
  });

  test('persists cart items across navigation', async ({ page }) => {
    await page.goto('/');
    await page
      .locator('.products__list--success__card')
      .first()
      .getByRole('button', { name: /add to cart/i })
      .click();

    await page.getByRole('link', { name: /^about$/i }).click();
    await expect(page).toHaveURL(/\/about$/);
    await page.getByRole('link', { name: /^main$/i }).click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { name: /your cart/i })).toBeVisible();
    await expect(page.getByText('1 items')).toBeVisible();
    await expect(
      page
        .locator('.products__list--success__card')
        .first()
        .getByRole('button', {
          name: /remove from cart/i,
        }),
    ).toBeVisible();
  });

  test('toggles theme across navigation and reload', async ({ page }) => {
    await page.goto('/');
    const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme);
    const nextTheme = initialTheme === 'dark' ? 'light' : 'dark';

    await page.getByRole('button', { name: new RegExp(initialTheme ?? 'light', 'i') }).click();
    await page.getByRole('link', { name: /^about$/i }).click();
    await page.reload();

    await expect
      .poll(() => page.evaluate(() => document.documentElement.dataset.theme))
      .toBe(nextTheme);
  });
});
