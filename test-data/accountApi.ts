import { expect, type APIRequestContext } from '@playwright/test';
import { type User } from './users';

/**
 * Helpers that use the API to prepare and clean up test data.
 * This is much faster than doing the same steps in the browser.
 */

/** Creates the user through the API, so a test can start with an existing account. */
export async function createAccountViaApi(request: APIRequestContext, user: User): Promise<void> {
  const response = await request.post('/api/createAccount', {
    form: {
      name: user.name,
      email: user.email,
      password: user.password,
      title: user.title,
      birth_date: user.birthDay,
      birth_month: user.birthMonth,
      birth_year: user.birthYear,
      firstname: user.firstName,
      lastname: user.lastName,
      company: user.company,
      address1: user.address,
      address2: '',
      country: user.country,
      zipcode: user.zipcode,
      state: user.state,
      city: user.city,
      mobile_number: user.mobileNumber,
    },
  });

  const body = await response.json();
  expect(body.responseCode, `create account: ${body.message}`).toBe(201);
}

/**
 * Deletes the user through the API, so tests do not leave data behind.
 * "Account not found" (404) is also accepted: if a test failed before the
 * account was created, there is nothing to clean up, and the cleanup should
 * not hide the real reason the test failed.
 */
export async function deleteAccountViaApi(request: APIRequestContext, user: User): Promise<void> {
  const response = await request.delete('/api/deleteAccount', {
    form: { email: user.email, password: user.password },
  });

  const body = await response.json();
  expect([200, 404], `delete account: ${body.message}`).toContain(body.responseCode);
}
