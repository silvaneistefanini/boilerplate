/**
 * @fileoverview Utilitários de validação com Zod.
 *
 * Decisão arquitetural: Zod oferece type inference, composição
 * e mensagens de erro claras. Centraliza a validação para
 * garantir consistência em toda a aplicação.
 */

import { z } from "zod";

import { ValidationError } from "../errors/AppError.js";

/**
 * Valida dados contra um schema Zod.
 *
 * @template T
 * @param {z.ZodSchema<T>} schema - Schema Zod
 * @param {unknown} data - Dados a validar
 * @returns {T} Dados validados e tipados
 * @throws {ValidationError} Se a validação falhar
 */
export function validateSchema(schema, data) {
    const result = schema.safeParse(data);

    if (!result.success) {
        const issues = result.error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message,
        }));

        throw new ValidationError("Falha na validação", { issues });
    }

    return result.data;
}

/**
 * Schema base para paginação.
 */
export const paginationSchema = z.object({
    page: z.coerce.number().min(1).default(1),
    limit: z.coerce.number().min(1).max(100).default(20),
});

/**
 * Schema base para UUID.
 */
export const uuidSchema = z.string().uuid();
