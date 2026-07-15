/**
 * @fileoverview Middleware de verificação de permissões granulares.
 */

import { ForbiddenError } from "../../core/errors/AppError.js";

/**
 * Fábrica de middleware de permissões.
 * Verifica se o usuário autenticado possui todas as permissões necessárias.
 *
 * @param {string[]} requiredPermissions - Permissões necessárias
 * @returns {Function} Middleware Express
 */
export function permissionMiddleware(requiredPermissions) {
    return (req, _res, next) => {
        const userPermissions = req.user?.permissions || [];
        const hasAll = requiredPermissions.every((perm) => userPermissions.includes(perm));

        if (!hasAll) {
            return next(new ForbiddenError("Permissões necessárias ausentes"));
        }

        next();
    };
}
