// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com';
const VALID_USER = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';

test.describe('SauceDemo', () => {

  // ─── Test 1: Successful login ───────────────────────────────────────────────
  test('logs in with valid credentials and shows the Products page', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.locator('[data-test="username"]').fill(VALID_USER);
    await page.locator('[data-test="password"]').fill(VALID_PASSWORD);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  // ─── Test 2: Add first product to cart ──────────────────────────────────────
  test('adds the first product to the cart and shows a badge of 1', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.locator('[data-test="username"]').fill(VALID_USER);
    await page.locator('[data-test="password"]').fill(VALID_PASSWORD);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);

    // Add the first product (Sauce Labs Backpack)
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Button should switch to "Remove"
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();

    // Cart badge should show 1
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  // ─── Test 3: Wrong password shows error message ──────────────────────────────
  test('shows an error message when logging in with a wrong password', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.locator('[data-test="username"]').fill(VALID_USER);
    await page.locator('[data-test="password"]').fill('wrong_password');
    await page.locator('[data-test="login-button"]').click();

    // Should stay on the login page
    await expect(page).toHaveURL(BASE_URL + '/');

    // Error container must be visible with the correct message
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      'Username and password do not match any user in this service'
    );
  });

});
