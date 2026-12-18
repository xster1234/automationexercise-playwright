import { BasePage } from './BasePage';

/** The product list: https://automationexercise.com/products */
export class ProductsPage extends BasePage {
  async open(): Promise<void> {
    await this.goto('/products');
  }

  /** Clicks "Add to cart" on one product, and closes the "Added!" dialog. */
  async addToCart(productId: number): Promise<void> {
    // We find the product by its id, not its name: ads on the site sometimes
    // insert links into product names, which changes the text on the page.
    await this.page.locator(`.productinfo [data-product-id="${productId}"]`).click();
    await this.closeAddedToCartDialog();
  }
}
