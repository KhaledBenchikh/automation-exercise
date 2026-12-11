import { randomUUID } from 'node:crypto';
import { expect, test } from '../../fixtures/ui-account.fixture';
import { HomePage } from '../../pages/home.page';
import { LoginPage } from '../../pages/login.page';
import { SignupPage } from '../../pages/signup.page';

test('signs up and deletes the account', async ({ page, accountCleanup }) => {
  const name = `Playwright ${randomUUID()}`;
  const email = `playwright-${randomUUID()}@example.com`;
  const loginPage = new LoginPage(page);
  const signupPage = new SignupPage(page);
  const homePage = new HomePage(page);

  await loginPage.goto();
  await loginPage.startSignup(name, email);

  await expect(signupPage.accountInformationHeading).toBeVisible();
  await signupPage.fillAccountInformation({
    password: `Playwright-${randomUUID()}!`,
    birthDay: '11',
    birthMonth: 'December',
    birthYear: '1990',
    firstName: 'Playwright',
    lastName: 'Test',
    address: '1 Test Street',
    country: 'India',
    state: 'Test State',
    city: 'Test City',
    zipcode: '00000',
    mobileNumber: '0000000000',
  });
  await signupPage.createAccount();
  accountCleanup.markCreated();

  await expect(signupPage.accountCreatedHeading).toBeVisible();
  await signupPage.continueAfterCreation();
  await expect(homePage.loggedInAs(name)).toBeVisible();
});
