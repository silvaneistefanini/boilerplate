/**
 * @fileoverview Middleware de ID de Requisição e ID de Correlação.
 *
 * Decisão arquitetural: Cada requisição recebe um ID único para
 * rastreamento distribuído. O ID de Correlação permite ligar requisições
 * entre serviços em arquiteturas de microsserviços.
 *
 * Vantagens: Rastreabilidade completa, debug facilitado, observabilidade.
 * Desvantagens: Overhead mínimo de UUID por requisição.
 */

import { v4 as uuidv4 } from "uuid";

const REQUEST_ID_HEADER = "x-request-id";
const CORRELATION_ID_HEADER = "x-correlation-id";

/**
 * Middleware que atribui ID de Requisição e ID de Correlação a cada requisição.
 */
export function requestIdMiddleware(req, res, next) {
    const requestId = req.get(REQUEST_ID_HEADER) || uuidv4();
    const correlationId = req.get(CORRELATION_ID_HEADER) || requestId;

    req.requestId = requestId;
    req.correlationId = correlationId;

    res.setHeader(REQUEST_ID_HEADER, requestId);
    res.setHeader(CORRELATION_ID_HEADER, correlationId);

    next();
}
