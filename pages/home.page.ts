import { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly accountDeletedHeading: Locator;

  constructor(private readonly page: Page) {
    this.accountDeletedHeading = page.getByRole('heading', { name: 'Account Deleted!' });
  }

  loggedInAs(name: string): Locator {
    return this.page.getByText(`Logged in as ${name}`, { exact: true });
  }

  async deleteAccount(): Promise<void> {
    await this.page.goto('/');
    await this.page.getByRole('link', { name: /Delete Account/ }).click();
  }
}
