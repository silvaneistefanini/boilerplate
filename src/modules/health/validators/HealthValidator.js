/**
 * @fileoverview Validador do módulo Health.
 */

import { healthRequestSchema } from "../dto/HealthDto.js";
import { validateSchema } from "../../../core/validation/schemaValidator.js";

/**
 * Valida a requisição de verificação de saúde.
 * @param {object} data
 */
export function validateHealthRequest(data) {
    return validateSchema(healthRequestSchema, data);
}
