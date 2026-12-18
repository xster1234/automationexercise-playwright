/** Payment card details for the checkout form. */
export interface Card {
  nameOnCard: string;
  number: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

/**
 * The site does not charge anything, so any card details are accepted.
 * 4111 1111 1111 1111 is a well-known test number that is not a real card.
 */
export const testCard: Card = {
  nameOnCard: 'Test User',
  number: '4111111111111111',
  cvc: '123',
  expiryMonth: '12',
  expiryYear: '2030',
};
