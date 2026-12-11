import { Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly searchResultsHeading: Locator;
  readonly addedHeading: Locator;
  readonly viewCartLink: Locator;

  constructor(private readonly page: Page) {
    this.searchResultsHeading = page.getByRole('heading', { name: 'Searched Products' });
    this.addedHeading = page.getByRole('heading', { name: 'Added!' });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
  }

  async searchProduct(query: string): Promise<void> {
    await this.page.goto('/products');
    await this.page.getByRole('textbox', { name: 'Search Product' }).fill(query);
    await this.page.getByRole('button', { name: '\uf002' }).click();
  }

  searchResult(productName: string): Locator {
    return this.page.getByText(productName, { exact: true }).first();
  }

  async addFirstSearchResultToCart(): Promise<void> {
    await this.page.getByText('Add to cart', { exact: true }).first().click();
  }
}
