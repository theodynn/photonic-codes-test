import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should redirect to Keycloak login and show Hello World after login', async ({ page }) => {
    // Navigate to the app
    await page.goto('/');

    // Should be redirected to Keycloak login page
    await expect(page).toHaveURL(/.*localhost:8080.*/);

    // Fill in Keycloak login form
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'testpassword');
    await page.click('#kc-login');

    // After login, should see Hello World
    await expect(page.getByRole('heading', { name: 'Hello World' })).toBeVisible();
  });
});
