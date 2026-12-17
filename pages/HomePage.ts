import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** The front page: https://automationexercise.com/ */
export class HomePage extends BasePage {
  readonly featuresItemsHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.featuresItemsHeading = page.getByRole('heading', { name: 'Features Items' });
  }

  async open(): Promise<void> {
    await super.open('/');
  }
}
