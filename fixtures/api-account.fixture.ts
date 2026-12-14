import { randomUUID } from 'node:crypto';
import { expect } from '@playwright/test';
import { pwApi, test as base } from 'pw-api-plugin';

type Account = {
  email: string;
  password: string;
};

export const test = base.extend<{ account: Account }>({
  account: async ({ request, page }, use) => {
    const account = {
      email: `playwright-${randomUUID()}@example.com`,
      password: `Playwright-${randomUUID()}!`,
    };
    let accountCreated = false;

    try {
      const response = await pwApi.post({ request, page }, '/api/createAccount', {
        form: {
          name: 'Playwright API Test',
          email: account.email,
          password: account.password,
          title: 'Mr',
          birth_date: '11',
          birth_month: '12',
          birth_year: '1990',
          firstname: 'Playwright',
          lastname: 'Test',
          company: 'Automation Exercise',
          address1: '1 Test Street',
          address2: 'Suite 1',
          country: 'India',
          zipcode: '00000',
          state: 'Test State',
          city: 'Test City',
          mobile_number: '0000000000',
        },
      });
      const body = await response.json();
      accountCreated = body.responseCode === 201;

      expect(response.status()).toBe(200);
      expect(body.responseCode).toBe(201);
      expect(body.message).toBe('User created!');

      await use(account);
    } finally {
      if (accountCreated) {
        const response = await pwApi.delete({ request, page }, '/api/deleteAccount', {
          form: { email: account.email, password: account.password },
        });
        const body = await response.json();

        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.message).toBe('Account deleted!');
      }
    }
  },
});

export { expect };
