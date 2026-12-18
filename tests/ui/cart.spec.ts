import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { CartPage } from '../../pages/CartPage';
import { products } from '../../test-data/products';

// Every test starts with a new browser, so the cart is always empty at the start.
// That is why these tests need no cleanup.

test.describe('Shopping cart', () => {
  test('products added from the product list are shown in the cart with price and total', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.open();
    await productsPage.addToCart(products.blueTop.id);
    await productsPage.addToCart(products.menTshirt.id);
    await cartPage.open();

    await expect(cartPage.rows).toHaveCount(2);
    for (const product of [products.blueTop, products.menTshirt]) {
      await expect(cartPage.price(product.id)).toHaveText(product.price);
      await expect(cartPage.quantity(product.id)).toHaveText('1');
      await expect(cartPage.total(product.id)).toHaveText(product.price);
    }
  });

  test('quantity chosen on the product page is shown in the cart', async ({ page }) => {
    const productDetailsPage = new ProductDetailsPage(page);
    const cartPage = new CartPage(page);

    await productDetailsPage.open(products.menTshirt.id);
    await productDetailsPage.addToCart(3);
    await cartPage.open();

    await expect(cartPage.rows).toHaveCount(1);
    await expect(cartPage.quantity(products.menTshirt.id)).toHaveText('3');
    // 3 x Rs. 400 = Rs. 1200
    await expect(cartPage.total(products.menTshirt.id)).toHaveText('Rs. 1200');
  });

  test('removed product disappears from the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.open();
    await productsPage.addToCart(products.blueTop.id);
    await cartPage.open();
    await expect(cartPage.row(products.blueTop.id)).toBeVisible();

    await cartPage.remove(products.blueTop.id);

    await expect(cartPage.row(products.blueTop.id)).toBeHidden();
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });
});
