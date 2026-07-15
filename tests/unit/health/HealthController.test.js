/**
 * @fileoverview Testes unitários do HealthController.
 */

import { describe, it, expect, vi } from 'vitest';
import { HealthController } from '../../../src/modules/health/controller/HealthController.js';

describe('HealthController', () => {
  it('deve retornar 200 com dados de saúde', async () => {
    const mockService = {
      checkHealth: vi.fn().mockResolvedValue({
        success: true,
        message: 'API está saudável',
        data: {
          status: 'healthy',
          timestamp: '2024-01-01T00:00:00Z',
          uptime: '0d 0h 0m 1s',
          version: '1.0.0',
          environment: 'test',
        },
      }),
    };

    const controller = new HealthController({ service: mockService });
    const req = {};
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    };

    await controller.check(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: true,
        message: 'API is healthy',
        data: expect.any(Object),
      }),
    );
  });
});
