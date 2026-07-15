/**
 * @fileoverview Middleware de verificação de perfis.
 */

import { ForbiddenError } from "../../core/errors/AppError.js";

/**
 * Fábrica de middleware de perfis.
 * Verifica se o usuário autenticado possui pelo menos um dos perfis permitidos.
 *
 * @param {string[]} allowedRoles - Perfis permitidos
 * @returns {Function} Middleware Express
 */
export function roleMiddleware(allowedRoles) {
    return (req, _res, next) => {
        const userRoles = req.user?.roles || [];
        const hasRole = allowedRoles.some((role) => userRoles.includes(role));

        if (!hasRole) {
            return next(new ForbiddenError("Permissões insuficientes"));
        }

        next();
    };
}
