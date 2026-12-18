import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { SignupPage } from '../../pages/SignupPage';
import { createUniqueUser, type User } from '../../test-data/users';
import { createAccountViaApi, deleteAccountViaApi } from '../../test-data/accountApi';

test.describe('User account', () => {
  let user: User;

  // Every test gets its own new user with a unique email address.
  test.beforeEach(() => {
    user = createUniqueUser();
  });

  // Clean up after every test, also when the test fails.
  test.afterEach(async ({ request }) => {
    await deleteAccountViaApi(request, user);
  });

  test('new user can sign up through the signup form', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);

    await loginPage.open();
    await loginPage.startSignup(user.name, user.email);
    await signupPage.fillAccountInformation(user);
    await signupPage.createAccount();

    await expect(signupPage.accountCreatedHeading).toHaveText('Account Created!');

    await signupPage.continue();

    await expect(signupPage.loggedInAs).toHaveText(`Logged in as ${user.name}`);
  });

  test('registered user can log in with email and password', async ({ page, request }) => {
    // The account is created through the API: this test is about logging in,
    // not about signing up, and the API is much faster than the form.
    await createAccountViaApi(request, user);
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(user.email, user.password);

    await expect(loginPage.loggedInAs).toHaveText(`Logged in as ${user.name}`);
  });

  test('login with wrong password shows an error and the user stays logged out', async ({ page, request }) => {
    await createAccountViaApi(request, user);
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(user.email, 'WrongPassword123!');

    await expect(loginPage.loginError).toHaveText('Your email or password is incorrect!');
    await expect(loginPage.loggedInAs).toBeHidden();
  });

  test('signup with an email that is already registered shows an error', async ({ page, request }) => {
    await createAccountViaApi(request, user);
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.startSignup(user.name, user.email);

    await expect(loginPage.signupError).toHaveText('Email Address already exist!');
    await expect(loginPage.loggedInAs).toBeHidden();
  });
});
