/**
 * @fileoverview Factories para criação de dados de teste.
 */

/**
 * Factory de HealthEntity.
 * @param {Object} [overrides]
 * @returns {Object}
 */
export function createHealthEntity(overrides = {}) {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: 123.456,
    version: '1.0.0',
    environment: 'test',
    ...overrides,
  };
}
