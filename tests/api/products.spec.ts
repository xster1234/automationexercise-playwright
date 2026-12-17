import { test, expect } from '@playwright/test';

test.describe('Products API', () => {
  test('GET /api/productsList returns a list of products', async ({ request }) => {
    const response = await request.get('/api/productsList');

    // The HTTP status must be 200 (OK).
    expect(response.status()).toBe(200);

    // This API always answers HTTP 200, so the real result is in "responseCode".
    const body = await response.json();
    expect(body.responseCode).toBe(200);

    // The list must contain at least one product.
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);

    // Every product must have the basic fields with the right types.
    for (const product of body.products) {
      expect(product).toMatchObject({
        id: expect.any(Number),
        name: expect.any(String),
        price: expect.any(String),
        brand: expect.any(String),
      });
    }
  });
});
