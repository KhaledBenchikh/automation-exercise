import { expect, test } from '@playwright/test';

test('searches products by the term top', async ({ request }) => {
  const response = await request.post('/api/searchProduct', {
    form: { search_product: 'top' },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.responseCode).toBe(200);
  expect(body.products).toEqual(
    expect.arrayContaining([expect.objectContaining({ name: 'Blue Top' })]),
  );
});
