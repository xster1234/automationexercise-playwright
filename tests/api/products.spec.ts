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

  test('POST /api/productsList is not supported', async ({ request }) => {
    const response = await request.post('/api/productsList');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual({
      responseCode: 405,
      message: 'This request method is not supported.',
    });
  });
});

test.describe('Search Product API', () => {
  test('POST /api/searchProduct returns only products that match the search term', async ({ request }) => {
    const searchTerm = 'top';

    // "form" sends the data the same way an HTML form does.
    const response = await request.post('/api/searchProduct', {
      form: { search_product: searchTerm },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);

    // The search matches the product name or its category, so each
    // product must contain the search term in one of them.
    for (const product of body.products) {
      const nameAndCategory = `${product.name} ${product.category.category}`.toLowerCase();
      expect(nameAndCategory, `product "${product.name}"`).toContain(searchTerm);
    }
  });

  test('POST /api/searchProduct without a search term returns "bad request"', async ({ request }) => {
    const response = await request.post('/api/searchProduct');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual({
      responseCode: 400,
      message: 'Bad request, search_product parameter is missing in POST request.',
    });
  });
});
