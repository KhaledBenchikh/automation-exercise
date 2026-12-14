import { expect, test } from '@playwright/test';
import { pwApi } from 'pw-api-plugin';

test('returns the products list', async ({ request, page }) => {
  const response = await pwApi.get({ request, page }, '/api/productsList');

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.responseCode).toBe(200);
  expect(body.products).toEqual(
    expect.arrayContaining([expect.objectContaining({ name: 'Blue Top' })]),
  );
});
