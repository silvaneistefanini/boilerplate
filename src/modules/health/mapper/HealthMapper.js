/**
 * @fileoverview Mapper do módulo Saúde.
 *
 * Decisão arquitetural: Mappers convertem entre camadas
 * (Domínio ↔ DTO ↔ Response) sem acoplamento.
 */

import { HealthEntity } from "../domain/HealthEntity.js";
import { HealthResponseDto } from "../dto/HealthDto.js";

/**
 * Converte entidade de domínio para DTO de resposta.
 * @param {HealthEntity} entity
 * @returns {HealthResponseDto}
 */
export function toHealthResponseDto(entity) {
    return new HealthResponseDto({
        success: true,
        message: "API está saudável",
        data: {
            status: entity.status,
            timestamp: entity.timestamp,
            uptime: entity.getFormattedUptime(),
            version: entity.version,
            environment: entity.environment,
        },
    });
}

/**
 * Converte dados brutos para entidade de domínio.
 * @param {object} raw
 * @returns {HealthEntity}
 */
export function toHealthEntity(raw) {
    return new HealthEntity(raw);
}
