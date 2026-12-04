const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Login Tests', () => {

    test('Verify successful login with valid credentials', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]')
            .fill('standard_user');

        await page.locator('[data-test="password"]')
            .fill('secret_sauce');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(page).toHaveURL(/inventory.html/);

        await expect(page.locator('.title'))
            .toHaveText('Products');

    });

    test('Verify login with invalid credentials', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]')
            .fill('invalid_user');

        await page.locator('[data-test="password"]')
            .fill('wrong_password');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(page.locator('[data-test="error"]'))
            .toBeVisible();

    });

});