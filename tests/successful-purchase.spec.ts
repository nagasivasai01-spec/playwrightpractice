
import { test, expect } from '@playwright/test';

test('Login and complete a successful purchase', async ({ page }) => {

  // Step 1: Launch SauceDemo application
  await page.goto('https://www.saucedemo.com/');

  // Step 2: Enter valid login credentials
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');

  // Step 3: Click on Login button
  await page.locator('#login-button').click();

  // Step 4: Verify Products page is displayed
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');

  // Step 5: Select the first product
  const productName = 'Sauce Labs Backpack';

  // Step 6: Click Add to cart
  await page.locator('#add-to-cart-sauce-labs-backpack').click();

  // Step 7: Verify cart count is updated to 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Step 8: Open shopping cart
  await page.locator('.shopping_cart_link').click();

  // Step 9: Verify selected product is displayed
  await expect(page.locator('.inventory_item_name'))
    .toHaveText(productName);

  // Step 10: Click Checkout
  await page.locator('#checkout').click();

  // Step 11: Enter customer details
  await page.locator('#first-name').fill('John');
  await page.locator('#last-name').fill('Tester');
  await page.locator('#postal-code').fill('500001');

  // Step 12: Click Continue
  await page.locator('#continue').click();

  // Step 13: Verify order summary
  await expect(page.locator('.inventory_item_name'))
    .toHaveText(productName);

  await expect(page.locator('.summary_info')).toBeVisible();

  // Verify total amount
  await expect(page.locator('.summary_total_label')).toBeVisible();

  // Step 14: Click Finish
  await page.locator('#finish').click();

  // Step 15: Verify successful order confirmation
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

  await expect(page.locator('.complete-text'))
    .toBeVisible();

});
