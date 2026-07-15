/**
 * @fileoverview Testes unitários do HealthService.
 */

import { describe, it, expect, vi } from 'vitest';
import { HealthService } from '../../../src/modules/health/service/HealthService.js';

describe('HealthService', () => {
  it('deve retornar o status de saúde com campos obrigatórios', async () => {
    const service = new HealthService();
    const result = await service.checkHealth();

    expect(result).toHaveProperty('success', true);
    expect(result).toHaveProperty('message', 'API está saudável');
    expect(result.data).toHaveProperty('status');
    expect(result.data).toHaveProperty('timestamp');
    expect(result.data).toHaveProperty('uptime');
    expect(result.data).toHaveProperty('version');
    expect(result.data).toHaveProperty('environment');
  });

  it('should indicate healthy status', async () => {
    const service = new HealthService();
    const result = await service.checkHealth();

    expect(result.data.status).toBe('healthy');
  });

  it('should format uptime as human readable', async () => {
    const mockRepo = {
      getSystemHealth: vi.fn().mockResolvedValue({
        status: 'healthy',
        timestamp: '2024-01-01T00:00:00Z',
        uptime: 3661,
        version: '1.0.0',
        environment: 'test',
      }),
    };

    const service = new HealthService({ repository: mockRepo });
    const result = await service.checkHealth();

    expect(result.data.uptime).toBe('0d 1h 1m 1s');
  });
});
