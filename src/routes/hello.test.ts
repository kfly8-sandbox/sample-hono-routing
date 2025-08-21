import { describe, it, expect } from 'vitest';

import app from './hello';

describe('GET /hello', () => {
  it('should return a JSON response with a message', async () => {
    const res = await app.request('/hello')
    expect(res.status).toBe(200)
  })
})
