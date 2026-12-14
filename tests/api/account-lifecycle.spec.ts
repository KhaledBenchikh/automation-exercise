import { pwApi } from 'pw-api-plugin';
import { expect, test } from '../../fixtures/api-account.fixture';

test('creates an account and verifies its login', async ({ request, page, account }) => {
  const response = await pwApi.post({ request, page }, '/api/verifyLogin', {
    form: { email: account.email, password: account.password },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.responseCode).toBe(200);
  expect(body.message).toBe('User exists!');
});
