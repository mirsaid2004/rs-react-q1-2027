// @vitest-environment node
import { test, expect } from 'vitest';

test('responds with the user', async () => {
  const response = await fetch(import.meta.env.VITE_API_GEOCODING);

  await expect(response.json()).resolves.toEqual({
    name: 'Tashkent',
    count: '1',
    language: 'en',
    format: 'json',
  });
});
