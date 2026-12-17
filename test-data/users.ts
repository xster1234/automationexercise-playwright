/** Everything needed to register a user on the site. */
export interface User {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs';
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

/**
 * Creates a new test user with a unique email address.
 * The site is shared by many people, so every test needs its own user
 * that nobody else has created.
 */
export function createUniqueUser(): User {
  const uniqueId = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;

  return {
    name: 'Test User',
    email: `pw-test-${uniqueId}@example.com`,
    password: 'Secret123!',
    title: 'Mr',
    birthDay: '15',
    birthMonth: '6',
    birthYear: '1990',
    firstName: 'Test',
    lastName: 'User',
    company: 'QA Company',
    address: 'Test Street 1',
    country: 'Canada',
    state: 'Ontario',
    city: 'Toronto',
    zipcode: 'M5V 2T6',
    mobileNumber: '4161234567',
  };
}
