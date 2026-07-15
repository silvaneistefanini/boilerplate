/**
 * @fileoverview Classe base para todos os erros da aplicação.
 *
 * Decisão arquitetural: Herança de Error nativo do Node.js permite
 * capturar erros específicos da aplicação separadamente de erros
 * inesperados do sistema.
 *
 * Vantagens: Stack trace preservado, instanceof funcional, código HTTP associado.
 * Desvantagens: Overhead mínimo de classe (aceitável).
 */

/**
 * Erro base da aplicação.
 * Todos os erros de domínio devem estender esta classe.
 */
export class AppError extends Error {
    /**
     * @param {string} message - Mensagem de erro
     * @param {number} statusCode - Código HTTP
     * @param {string} code - Código interno do erro
     * @param {Record<string, unknown>} [details] - Detalhes adicionais
     */
    constructor(message, statusCode = 500, code = "INTERNAL_ERROR", details = undefined) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
        this.isOperational = true; // Erros operacionais vs. programação
        Error.captureStackTrace(this, this.constructor);
    }
}

/**
 * Erro de validação (400 Bad Request).
 */
export class ValidationError extends AppError {
    constructor(message = "Falha na validação", details = undefined) {
        super(message, 400, "VALIDATION_ERROR", details);
    }
}

/**
 * Erro de recurso não encontrado (404 Not Found).
 */
export class NotFoundError extends AppError {
    constructor(resource = "Recurso") {
        super(`${resource} não encontrado`, 404, "NOT_FOUND");
    }
}

/**
 * Erro de autenticação (401 Unauthorized).
 */
export class UnauthorizedError extends AppError {
    constructor(message = "Não autorizado") {
        super(message, 401, "UNAUTHORIZED");
    }
}

/**
 * Erro de permissão (403 Forbidden).
 */
export class ForbiddenError extends AppError {
    constructor(message = "Acesso proibido") {
        super(message, 403, "FORBIDDEN");
    }
}

/**
 * Erro de conflito (409 Conflict).
 */
export class ConflictError extends AppError {
    constructor(message = "Conflito") {
        super(message, 409, "CONFLICT");
    }
}

/**
 * Erro de serviço indisponível (503 Service Unavailable).
 */
export class ServiceUnavailableError extends AppError {
    constructor(message = "Serviço indisponível") {
        super(message, 503, "SERVICE_UNAVAILABLE");
    }
}
