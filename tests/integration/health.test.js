/**
 * @fileoverview Testes de integração do módulo Health.
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';

describe('Health API Integration', () => {
  let app;

  beforeAll(() => {
    app = createApp();
  });

  it('GET /api/v1/health should return 200 with health data', async () => {
    const response = await request(app).get('/api/v1/health');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('success', true);
    expect(response.body).toHaveProperty('message', 'API is healthy');
    expect(response.body.data).toHaveProperty('status', 'healthy');
    expect(response.body.data).toHaveProperty('timestamp');
    expect(response.body.data).toHaveProperty('uptime');
    expect(response.body.data).toHaveProperty('version');
    expect(response.body.data).toHaveProperty('environment');
    expect(response.body).toHaveProperty('timestamp');
  });

  it('GET /api/v1/health should include request id header', async () => {
    const response = await request(app).get('/api/v1/health');

    expect(response.headers['x-request-id']).toBeDefined();
    expect(response.headers['x-correlation-id']).toBeDefined();
  });

  it('GET /api/v1/nonexistent should return 404', async () => {
    const response = await request(app).get('/api/v1/nonexistent');

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('success', false);
    expect(response.body).toHaveProperty('code', 'NOT_FOUND');
  });
});
