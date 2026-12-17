import { type Locator, type Page } from '@playwright/test';

/**
 * Things that are shared by every page on the site:
 * the header with the logo and the main menu, and the cookie consent dialog.
 * Other page objects extend this class.
 */
export class BasePage {
  readonly page: Page;
  readonly header: Locator;
  readonly logo: Locator;
  /** The "Logged in as <name>" text in the menu. Only shown when logged in. */
  readonly loggedInAs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('#header');
    this.logo = page.getByAltText('Website for automation practice');
    this.loggedInAs = this.header.getByText('Logged in as');
  }

  /** Opens a page on the site, e.g. open('/products'). */
  protected async open(path: string): Promise<void> {
    // The cookie consent dialog can show up at any time and block clicks.
    // addLocatorHandler tells Playwright: "if this dialog is in the way,
    // click Consent and carry on". This is the one place we handle it.
    await this.page.addLocatorHandler(
      this.page.getByRole('button', { name: 'Consent' }),
      async (consentButton) => {
        await consentButton.click();
      },
    );
    await this.page.goto(path);
  }

  /** A link in the main menu at the top of the page, e.g. "Products". */
  menuLink(name: string): Locator {
    return this.header.getByRole('link', { name });
  }
}
