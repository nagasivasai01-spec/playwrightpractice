
import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {

    readonly page: Page;

    // Locators
    readonly pageTitle: Locator;
    readonly productItems: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly sortDropdown: Locator;
    readonly shoppingCart: Locator;
    readonly cartBadge: Locator;

    // Constructor
    constructor(page: Page) {

        this.page = page;

        // Page title
        this.pageTitle = page.locator('.title');

        // Product locators
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');

        // Sorting dropdown
        this.sortDropdown = page.locator(
            '[data-test="product-sort-container"]'
        );

        // Shopping cart
        this.shoppingCart = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    // Verify Inventory page
    async verifyInventoryPage() {
        await expect(this.pageTitle).toHaveText('Products');
    }

    // Get all product names
    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    // Get all product prices
    async getProductPrices() {
        return await this.productPrices.allTextContents();
    }

    // Sort products by Price Low to High
    async sortProductsLowToHigh() {
        await this.sortDropdown.selectOption('lohi');
    }

    // Sort products by Price High to Low
    async sortProductsHighToLow() {
        await this.sortDropdown.selectOption('hilo');
    }

    // Sort products by Name A to Z
    async sortProductsAtoZ() {
        await this.sortDropdown.selectOption('az');
    }

    // Sort products by Name Z to A
    async sortProductsZtoA() {
        await this.sortDropdown.selectOption('za');
    }

    // Add product to cart using product name
    async addProductToCart(productName: string) {

        const product = this.page.locator('.inventory_item')
            .filter({ hasText: productName });

        await product.locator('button').click();
    }

    // Verify cart badge count
    async verifyCartCount(count: string) {
        await expect(this.cartBadge).toHaveText(count);
    }

    // Open shopping cart
    async openShoppingCart() {
        await this.shoppingCart.click();
    }

    // Verify product is displayed
    async verifyProductDisplayed(productName: string) {
        await expect(this.productNames.filter({
            hasText: productName
        })).toBeVisible();
    }

    // Get the first product name
    async getFirstProductName() {
        return await this.productNames.first().innerText();
    }

    // Add first product to cart
    async addFirstProductToCart() {
        await this.productItems.first().locator('button').click();
    }
}
