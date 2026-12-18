import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * The checkout page: https://automationexercise.com/checkout
 * Shows the delivery and billing address and the order, before payment.
 * Reached from the cart with "Proceed To Checkout" (only when logged in).
 */
export class CheckoutPage extends BasePage {
  readonly deliveryAddress: Locator;
  readonly billingAddress: Locator;
  /** The "Total Amount" for the whole order, at the bottom of the table. */
  readonly totalAmount: Locator;
  readonly comment: Locator;
  readonly placeOrderButton: Locator;

  constructor(page: Page) {
    super(page);
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.totalAmount = page
      .locator('#cart_info tr')
      .filter({ hasText: 'Total Amount' })
      .locator('.cart_total_price');
    this.comment = page.locator('#ordermsg textarea');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
  }

  /** The order row for one product. Each row has id="product-<id>", as in the cart. */
  row(productId: number): Locator {
    return this.page.locator(`#product-${productId}`);
  }

  async placeOrder(comment: string): Promise<void> {
    await this.comment.fill(comment);
    await this.placeOrderButton.click();
  }
}
