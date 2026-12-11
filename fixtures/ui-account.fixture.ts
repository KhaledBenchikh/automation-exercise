import { test as uiTest, expect } from './ui.fixture';
import { HomePage } from '../pages/home.page';

type AccountCleanup = {
  markCreated: () => void;
};

export const test = uiTest.extend<{ accountCleanup: AccountCleanup }>({
  accountCleanup: async ({ page }, use) => {
    let accountCreated = false;

    try {
      await use({
        markCreated: () => {
          accountCreated = true;
        },
      });
    } finally {
      if (accountCreated) {
        const homePage = new HomePage(page);
        await homePage.deleteAccount();
        await expect(homePage.accountDeletedHeading).toBeVisible();
      }
    }
  },
});

export { expect };
