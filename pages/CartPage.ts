import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** The shopping cart: https://automationexercise.com/view_cart */
export class CartPage extends BasePage {
  /** All product rows in the cart table. */
  readonly rows: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.rows = page.locator('#cart_info_table tbody tr');
    this.emptyCartMessage = page.getByText('Cart is empty!');
  }

  async open(): Promise<void> {
    await this.goto('/view_cart');
  }

  /**
   * The cart row for one product. Each row has id="product-<id>".
   * We use the id, not the name, because ads sometimes change the name text.
   */
  row(productId: number): Locator {
    return this.page.locator(`#product-${productId}`);
  }

  price(productId: number): Locator {
    return this.row(productId).locator('.cart_price');
  }

  quantity(productId: number): Locator {
    return this.row(productId).locator('.cart_quantity');
  }

  total(productId: number): Locator {
    return this.row(productId).locator('.cart_total');
  }

  /** Goes on to the checkout page. Only works when logged in. */
  async proceedToCheckout(): Promise<void> {
    await this.page.getByText('Proceed To Checkout').click();
  }

  async remove(productId: number): Promise<void> {
    await this.row(productId).locator('.cart_quantity_delete').click();
  }
}
