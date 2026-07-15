/**
 * @fileoverview Handler para rotas não encontradas (404).
 */

import { NotFoundError } from "../errors/AppError.js";

/**
 * Middleware para rotas não encontradas.
 * Deve ser registrado APÓS todas as rotas definidas.
 */
export function notFoundHandler(req, _res, next) {
    next(new NotFoundError(`Route ${req.method} ${req.path}`));
}
