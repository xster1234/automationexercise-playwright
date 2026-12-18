import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { PaymentPage } from '../../pages/PaymentPage';
import { createUniqueUser, type User } from '../../test-data/users';
import { createAccountViaApi, deleteAccountViaApi } from '../../test-data/accountApi';
import { products } from '../../test-data/products';
import { testCard } from '../../test-data/payment';

test.describe('Checkout', () => {
  let user: User;

  test.beforeEach(() => {
    user = createUniqueUser();
  });

  test.afterEach(async ({ request }) => {
    await deleteAccountViaApi(request, user);
  });

  test('logged-in customer can buy products and the order is confirmed', async ({ page, request }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const paymentPage = new PaymentPage(page);

    // An E2E test has many steps. test.step gives each part a name in the
    // report, so it is easy to see where the journey stopped if it fails.
    await test.step('log in with an existing account', async () => {
      // The account is created through the API: signing up is tested elsewhere.
      await createAccountViaApi(request, user);
      await loginPage.open();
      await loginPage.login(user.email, user.password);
      await expect(loginPage.loggedInAs).toHaveText(`Logged in as ${user.name}`);
    });

    await test.step('add two products to the cart', async () => {
      await productsPage.open();
      await productsPage.addToCart(products.blueTop.id);
      await productsPage.addToCart(products.menTshirt.id);
      await cartPage.open();
      await expect(cartPage.rows).toHaveCount(2);
    });

    await test.step('checkout shows the address and order of the customer', async () => {
      await cartPage.proceedToCheckout();

      for (const address of [checkoutPage.deliveryAddress, checkoutPage.billingAddress]) {
        await expect(address).toContainText(`${user.title}. ${user.firstName} ${user.lastName}`);
        await expect(address).toContainText(user.address);
        await expect(address).toContainText(user.city);
        await expect(address).toContainText(user.zipcode);
        await expect(address).toContainText(user.country);
        await expect(address).toContainText(user.mobileNumber);
      }
      await expect(checkoutPage.row(products.blueTop.id)).toBeVisible();
      await expect(checkoutPage.row(products.menTshirt.id)).toBeVisible();
      await expect(checkoutPage.totalAmount).toHaveText('Rs. 900');
    });

    await test.step('pay and get the order confirmation', async () => {
      await checkoutPage.placeOrder('Please deliver after 5 pm.');
      await paymentPage.pay(testCard);

      await expect(paymentPage.orderPlacedHeading).toHaveText('Order Placed!');
      await expect(paymentPage.orderConfirmedMessage).toBeVisible();
    });

    await test.step('the cart is empty after the order', async () => {
      await cartPage.open();
      await expect(cartPage.emptyCartMessage).toBeVisible();
    });
  });
});
