import { expect, test } from '../../fixtures/ui.fixture';
import { CartPage } from '../../pages/cart.page';
import { ProductsPage } from '../../pages/products.page';

test('searches for Blue Top and adds it to the cart', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  await productsPage.searchProduct('Blue Top');

  await expect(productsPage.searchResultsHeading).toBeVisible();
  await expect(productsPage.searchResult('Blue Top')).toBeVisible();
  await productsPage.addFirstSearchResultToCart();

  await expect(productsPage.addedHeading).toBeVisible();
  await productsPage.viewCartLink.click();

  const productRow = cartPage.productRow('Blue Top');
  await expect(productRow).toBeVisible();
  await expect(productRow).toContainText('Rs. 500');
  await expect(productRow.getByRole('button', { name: '1' })).toBeVisible();
});
