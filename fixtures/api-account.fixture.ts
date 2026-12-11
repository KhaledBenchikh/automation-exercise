import { randomUUID } from 'node:crypto';
import { test as base, expect } from '@playwright/test';

type Account = {
  email: string;
  password: string;
};

export const test = base.extend<{ account: Account }>({
  account: async ({ request }, use) => {
    const account = {
      email: `playwright-${randomUUID()}@example.com`,
      password: `Playwright-${randomUUID()}!`,
    };
    let accountCreated = false;

    try {
      const response = await request.post('/api/createAccount', {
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
        const response = await request.delete('/api/deleteAccount', {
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
