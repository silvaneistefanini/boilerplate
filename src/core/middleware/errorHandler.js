/**
 * @fileoverview Error Handler Global da aplicação.
 *
 * Decisão arquitetural: Único ponto de tratamento de erros,
 * garantindo respostas padronizadas e logs consistentes.
 *
 * Fluxo:
 * 1. Verifica se é erro operacional (AppError)
 * 2. Se for, responde com status code apropriado
 * 3. Se não for, responde com 500 genérico (não expõe detalhes)
 * 4. Sempre loga o erro completo
 */

import { AppError } from "../errors/AppError.js";
import { createErrorResponse } from "../response/ApiResponse.js";

/**
 * Error handler global.
 * Deve ser registrado APÓS todas as rotas e o notFoundHandler.
 *
 * @param {Error} err - Erro capturado
 * @param {import('express').Request} req - Requisição
 * @param {import('express').Response} res - Resposta
 * @param {import('express').NextFunction} _next - Next function (obrigatório para Express reconhecer como error handler)
 */
export function globalErrorHandler(err, req, res, _next) {
    const logger = req.logger || console;

    const isOperational = err instanceof AppError && err.isOperational;

    if (isOperational) {
        logger.warn(
            {
                err: {
                    message: err.message,
                    code: err.code,
                    statusCode: err.statusCode,
                    details: err.details,
                },
                requestId: req.requestId,
                correlationId: req.correlationId,
                path: req.path,
                method: req.method,
            },
            "Erro operacional",
        );

        return res
            .status(err.statusCode)
            .json(createErrorResponse(err.message, err.code, err.details));
    }

    // Erros não operacionais (bugs, exceções inesperadas)
    logger.error(
        {
            err: {
                message: err.message,
                stack: err.stack,
            },
            requestId: req.requestId,
            correlationId: req.correlationId,
            path: req.path,
            method: req.method,
        },
        "Erro inesperado",
    );

    // Em produção, não expõe detalhes do erro
    const isProduction = process.env.NODE_ENV === "production";

    return res
        .status(500)
        .json(
            createErrorResponse(
                isProduction ? "Erro interno do servidor" : err.message,
                "INTERNAL_ERROR",
                isProduction ? undefined : { stack: err.stack },
            ),
        );
}
