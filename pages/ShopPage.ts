import type { Locator, Page } from '@playwright/test';

export class ShopPage {
  readonly quantity: Locator;
  readonly addToCart: Locator;
  readonly cartSummary: Locator;
  readonly checkout: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.quantity = page.getByLabel('Quantity');
    this.addToCart = page.getByRole('button', { name: 'Add to cart' });
    this.cartSummary = page.locator('#cart-summary');
    this.checkout = page.getByRole('button', { name: 'Checkout' });
    this.error = page.getByRole('alert');
  }

  async setQuantity(quantity: number) {
    await this.quantity.fill(String(quantity));
  }

  async addToCartWithQuantity(quantity: number) {
    await this.setQuantity(quantity);
    await this.addToCart.click();
  }

  async openCheckout() {
    await this.checkout.click();
  }
}
