/**
 * @fileoverview Middleware de logging de requisições HTTP.
 *
 * Decisão arquitetural: Logar todas as requisições permite
 * rastreamento completo, análise de performance e debugging.
 */

import { logger } from "./PinoLogger.js";

/**
 * Middleware que loga todas as requisições HTTP.
 * Inclui tempo de resposta, status code, método e path.
 */
export function requestLoggerMiddleware(req, res, next) {
    const start = process.hrtime.bigint();

    const requestLogger = logger.child({
        requestId: req.requestId,
        correlationId: req.correlationId,
    });

    req.logger = requestLogger;

    res.on("finish", () => {
        const durationMs = Number(process.hrtime.bigint() - start) / 1e6;

        requestLogger.info(
            {
                method: req.method,
                path: req.path,
                statusCode: res.statusCode,
                durationMs: Math.round(durationMs * 100) / 100,
                contentLength: res.get("content-length"),
                userAgent: req.get("user-agent"),
                ip: req.ip || req.connection.remoteAddress,
            },
            "Requisição HTTP",
        );
    });

    next();
}
