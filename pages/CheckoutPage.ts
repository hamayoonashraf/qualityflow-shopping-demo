import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly name: Locator;
  readonly address: Locator;
  readonly card: Locator;
  readonly failPayment: Locator;
  readonly placeOrder: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.name = page.getByLabel('Name');
    this.address = page.getByLabel('Address');
    this.card = page.getByLabel('Synthetic card');
    this.failPayment = page.getByLabel('Simulate payment failure');
    this.placeOrder = page.getByRole('button', { name: 'Place mock order' });
    this.error = page.getByRole('alert');
  }

  async fillFabricatedDetails() {
    await this.name.fill('Synthetic Shopper');
    await this.address.fill('123 Synthetic Test Lane');
  }

  async submit() {
    await this.placeOrder.click();
  }
}
