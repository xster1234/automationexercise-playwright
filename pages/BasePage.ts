import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Google's ad services. The site shows ads that can cover the page or change
 * product names. Ads are not what we test, so the tests block them.
 */
const AD_HOSTS = [
  'googlesyndication.com',
  'doubleclick.net',
  'googleadservices.com',
  'adtrafficquality.google',
];

function isAdRequest(url: URL): boolean {
  return AD_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`));
}

/**
 * Things that are shared by every page on the site:
 * the header with the logo and the main menu, the cookie consent dialog, and ad blocking.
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

  /** Opens a page on the site, e.g. goto('/products'). Used by each page's open(). */
  protected async goto(path: string): Promise<void> {
    // Stop every request to an ad service before it reaches the internet.
    await this.page.route(isAdRequest, (route) => route.abort());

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

  /**
   * After "Add to cart" the site shows an "Added!" dialog.
   * This waits for it and closes it with "Continue Shopping".
   */
  protected async closeAddedToCartDialog(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Added!' })).toBeVisible();
    await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
  }

  /** A link in the main menu at the top of the page, e.g. "Products". */
  menuLink(name: string): Locator {
    return this.header.getByRole('link', { name });
  }
}
