import { expect, test } from '@playwright/test';

test('returns the products list', async ({ request }) => {
  const response = await request.get('/api/productsList');

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.responseCode).toBe(200);
  expect(body.products).toEqual(
    expect.arrayContaining([expect.objectContaining({ name: 'Blue Top' })]),
  );
});
