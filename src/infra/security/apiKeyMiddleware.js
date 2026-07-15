/**
 * @fileoverview Middleware de autenticação por Chave de API.
 */

import env from "../../config/env.js";
import { UnauthorizedError } from "../../core/errors/AppError.js";

/**
 * Middleware de autenticação por Chave de API.
 * Verifica o header x-api-key.
 */
export function apiKeyMiddleware(req, _res, next) {
    const apiKey = req.get("x-api-key");

    if (!apiKey || apiKey !== env.API_KEY) {
        return next(new UnauthorizedError("Chave de API inválida ou ausente"));
    }

    next();
}
