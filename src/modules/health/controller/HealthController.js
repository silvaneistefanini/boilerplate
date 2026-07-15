/**
 * @fileoverview Controlador do módulo Saúde.
 *
 * Decisão arquitetural: Controlador recebe Request, chama Service,
 * retorna Response. ZERO lógica de negócio aqui.
 *
 * Padrão obrigatório:
 *   Receber Request
 *   ↓
 *   Chamar Service
 *   ↓
 *   Retornar Response
 */

import { HealthService } from "../service/HealthService.js";
import { asyncHandler } from "../../../core/middleware/asyncHandler.js";
import { createSuccessResponse } from "../../../core/response/ApiResponse.js";

export class HealthController {
    /**
     * @param {Object} [dependencies]
     * @param {HealthService} [dependencies.service]
     */
    constructor({ service = new HealthService() } = {}) {
        this.service = service;
        this.check = asyncHandler(this.check.bind(this));
    }

    /**
     * GET /saúde
     * @param {import('express').Request} _req
     * @param {import('express').Response} res
     */
    async check(_req, res) {
        const result = await this.service.checkHealth();
        return res.status(200).json(createSuccessResponse(result.data, result.message));
    }
}
