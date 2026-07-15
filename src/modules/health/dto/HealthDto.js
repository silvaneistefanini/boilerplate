/**
 * @fileoverview DTO (Objeto de Transferência de Dados) para Saúde.
 *
 * Decisão arquitetural: DTOs definem o formato de entrada/saída,
 * desacoplando a API do domínio. Permitem validação e transformação.
 */

import { z } from "zod";

/**
 * Schema de validação para requisição de verificação de saúde.
 */
export const healthRequestSchema = z.object({}).optional();

/**
 * DTO de resposta de verificação de saúde.
 */
export class HealthResponseDto {
    /**
     * @param {Object} params
     * @param {boolean} params.success
     * @param {string} params.message
     * @param {Object} params.data
     * @param {string} params.data.status
     * @param {string} params.data.timestamp
     * @param {string} params.data.uptime
     * @param {string} params.data.version
     * @param {string} params.data.environment
     */
    constructor({ success, message, data }) {
        this.success = success;
        this.message = message;
        this.data = data;
    }
}
