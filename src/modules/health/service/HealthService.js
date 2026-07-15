/**
 * @fileoverview Service do módulo Saúde.
 *
 * Decisão arquitetural: Services contêm toda a lógica de negócio.
 * Não conhecem Express. Recebem dados, processam e retornam.
 */

import { HealthRepository } from "../repository/HealthRepository.js";
import { toHealthEntity, toHealthResponseDto } from "../mapper/HealthMapper.js";

export class HealthService {
    /**
     * @param {Object} [dependencies]
     * @param {HealthRepository} [dependencies.repository]
     */
    constructor({ repository = new HealthRepository() } = {}) {
        this.repository = repository;
    }

    /**
     * Executa a verificação de saúde da API.
     * @returns {Promise<Object>}
     */
    async checkHealth() {
        const raw = await this.repository.getSystemHealth();
        const entity = toHealthEntity(raw);
        return toHealthResponseDto(entity);
    }
}
