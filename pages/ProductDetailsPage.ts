import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** The page for a single product, e.g. https://automationexercise.com/product_details/2 */
export class ProductDetailsPage extends BasePage {
  readonly quantity: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.quantity = page.locator('#quantity');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
  }

  async open(productId: number): Promise<void> {
    await this.goto(`/product_details/${productId}`);
  }

  /** Sets the quantity, clicks "Add to cart", and closes the dialog. */
  async addToCart(quantity: number): Promise<void> {
    await this.quantity.fill(String(quantity));
    await this.addToCartButton.click();
    await this.closeAddedToCartDialog();
  }
}
