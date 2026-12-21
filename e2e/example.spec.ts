// oxlint-disable max-lines-per-function
import { expect, test } from '@playwright/test';
import { mockCharacterApi } from './fixture';

test.describe('Character Catalog E2E', () => {
  test.beforeEach(async ({ page }) => {
    await mockCharacterApi(page);
  });

  test('paginates the character list forward and backward', async ({ page }) => {
    await page.goto('/characters');

    await expect(page.getByText('Rick Sanchez')).toBeVisible();
    await expect(page.getByText('Page 1 of', { exact: false })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Previous' })).toBeDisabled();

    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page).toHaveURL(/page=2/);
    await expect(page.getByText('Summer Smith')).toBeVisible();
    await expect(page.getByText('Page 2 of 2')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Next' })).toBeDisabled();

    await page.getByRole('button', { name: 'Previous' }).click();

    await expect(page).toHaveURL(/page=1/);
    await expect(page.getByText('Rick Sanchez')).toBeVisible();
  });

  test('searches characters and displays error state when no match exists', async ({ page }) => {
    await page.goto('/characters');
    await expect(page.getByText('Rick Sanchez')).toBeVisible();

    const searchInput = page.getByPlaceholder('Search character...');
    await searchInput.fill('Summer');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page).toHaveURL(/search=Summer/);
    await expect(page).toHaveURL(/page=1/);
    await expect(page.getByText('Summer Smith')).toBeVisible();
    await expect(page.getByText('Rick Sanchez')).toBeHidden();

    await searchInput.fill('NonexistentName');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.getByText('Could not Character')).toBeVisible();
    await expect(page.getByText('There is nothing here')).toBeVisible();
  });

  test('opens and closes a character detail view while keeping query params', async ({ page }) => {
    await page.goto('/characters?search=Morty&page=1');
    await expect(page.getByText('Morty Smith')).toBeVisible();

    await page.getByRole('link', { name: /Morty Smith/i }).click();

    await expect(page).toHaveURL(/\/characters\/2\?.*search=Morty/);
    await expect(page.getByText('Detail Outlet')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();

    await page.locator('a.detail__header__close').click();

    await expect(page).toHaveURL(/\/characters\?.*search=Morty/);
    await expect(page.getByText('Detail Outlet')).toBeHidden();
  });

  test('renders 404 fallback on unknown routes and from About preview link', async ({ page }) => {
    await page.goto('/some/non-existent-route');
    await expect(page.getByRole('heading', { name: /not found|404/i })).toBeVisible();

    await page.goto('/about');
    await page.getByRole('link', { name: /preview 404 route/i }).click();
    await expect(page).toHaveURL(/\/\*|non-existent|404/i);
  });
});
