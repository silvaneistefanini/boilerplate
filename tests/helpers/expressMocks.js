/**
 * @fileoverview Helpers para testes.
 */

import { vi } from 'vitest';

/**
 * Cria um mock de request do Express.
 */
export function createMockRequest(overrides = {}) {
  return {
    body: {},
    params: {},
    query: {},
    headers: {},
    get: vi.fn(),
    requestId: 'test-request-id',
    correlationId: 'test-correlation-id',
    logger: {
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
      debug: vi.fn(),
    },
    ...overrides,
  };
}

/**
 * Cria um mock de response do Express.
 */
export function createMockResponse() {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  res.setHeader = vi.fn().mockReturnValue(res);
  res.get = vi.fn();
  return res;
}

/**
 * Cria um mock de next function.
 */
export function createMockNext() {
  return vi.fn();
}
