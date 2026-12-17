import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Home page', () => {
  test('loads and shows the logo, main menu and featured products', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();

    await expect(page).toHaveTitle('Automation Exercise');
    await expect(homePage.logo).toBeVisible();

    for (const link of ['Home', 'Products', 'Cart', 'Signup / Login', 'Contact us']) {
      await expect(homePage.menuLink(link)).toBeVisible();
    }

    await expect(homePage.featuresItemsHeading).toBeVisible();
  });
});
