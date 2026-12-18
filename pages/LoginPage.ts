import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * The "Signup / Login" page: https://automationexercise.com/login
 * It has two forms: log in to an existing account, and start a new signup.
 */
export class LoginPage extends BasePage {
  readonly loginEmail: Locator;
  readonly loginPassword: Locator;
  readonly loginButton: Locator;
  /** The red error text under the login form, e.g. "Your email or password is incorrect!" */
  readonly loginError: Locator;

  readonly signupName: Locator;
  readonly signupEmail: Locator;
  readonly signupButton: Locator;
  /** The red error text under the signup form, e.g. "Email Address already exist!" */
  readonly signupError: Locator;

  constructor(page: Page) {
    super(page);
    // data-qa attributes are added by the site for test automation,
    // so they are the most stable way to find these fields.
    this.loginEmail = page.getByTestId('login-email');
    this.loginPassword = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-button');

    this.signupName = page.getByTestId('signup-name');
    this.signupEmail = page.getByTestId('signup-email');
    this.signupButton = page.getByTestId('signup-button');

    // The error messages have no data-qa or role. They are the red paragraph
    // inside each form, so we look for that within the right form.
    this.loginError = page.locator('.login-form p[style*="color: red"]');
    this.signupError = page.locator('.signup-form p[style*="color: red"]');
  }

  async open(): Promise<void> {
    await this.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  /** Fills in name and email and goes on to the full signup form. */
  async startSignup(name: string, email: string): Promise<void> {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }
}
