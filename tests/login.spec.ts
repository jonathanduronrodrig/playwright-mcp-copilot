import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * Playwright test for SauceDemo login functionality.
 * Implements Page Object Model and best practices.
 */
test.describe('SauceDemo Login Functionality', () => {

    test('should show error with invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login('invalid_user', 'invalid_pass');

        // Assert error message is visible
        await expect(loginPage.errorMessage).toBeVisible();
    });
});