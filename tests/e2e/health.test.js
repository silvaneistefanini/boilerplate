/**
 * @fileoverview Testes E2E do módulo Saúde.
 */

import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';

describe('Saúde E2E', () => {
  it('fluxo completo de verificação de saúde', async () => {
    const app = createApp();

    const response = await request(app)
      .get('/api/v1/health')
      .set('Accept', 'application/json');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe('healthy');
  });
});
