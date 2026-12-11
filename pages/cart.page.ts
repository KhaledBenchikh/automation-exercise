import { Locator, Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  productRow(productName: string): Locator {
    return this.page.getByRole('row').filter({ hasText: productName });
  }
}
