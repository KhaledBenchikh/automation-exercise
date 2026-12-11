import { Locator, Page } from '@playwright/test';

export type AccountDetails = {
  password: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
};

export class SignupPage {
  readonly accountInformationHeading: Locator;
  readonly accountCreatedHeading: Locator;

  constructor(private readonly page: Page) {
    this.accountInformationHeading = page.getByRole('heading', {
      name: 'Enter Account Information',
    });
    this.accountCreatedHeading = page.getByRole('heading', { name: 'Account Created!' });
  }

  async fillAccountInformation(details: AccountDetails): Promise<void> {
    await this.page.getByRole('radio', { name: 'Mr.' }).check();
    await this.page.getByLabel('Password *').fill(details.password);
    await this.page.locator('#days').selectOption({ label: details.birthDay });
    await this.page.locator('#months').selectOption({ label: details.birthMonth });
    await this.page.locator('#years').selectOption({ label: details.birthYear });
    await this.page.getByLabel('First name *').fill(details.firstName);
    await this.page.getByLabel('Last name *').fill(details.lastName);
    await this.page
      .getByLabel('Address * (Street address, P.O. Box, Company name, etc.)')
      .fill(details.address);
    await this.page.getByLabel('Country *').selectOption({ label: details.country });
    await this.page.getByLabel('State *').fill(details.state);
    await this.page.getByLabel('City *').fill(details.city);
    await this.page.locator('#zipcode').fill(details.zipcode);
    await this.page.getByLabel('Mobile Number *').fill(details.mobileNumber);
  }

  async createAccount(): Promise<void> {
    await this.page.getByRole('button', { name: 'Create Account' }).click();
  }

  async continueAfterCreation(): Promise<void> {
    await this.page.getByRole('link', { name: 'Continue' }).click();
  }
}
