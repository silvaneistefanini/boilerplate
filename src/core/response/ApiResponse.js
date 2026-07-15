/**
 * @fileoverview Construtor de respostas padronizadas da API.
 *
 * Decisão arquitetural: Centralizar o formato de resposta garante:
 * - Consistência em toda a API
 * - Fácil manutenção de mudanças no formato
 * - Melhor documentação automática
 */

/**
 * Cria resposta de sucesso padronizada.
 * @param {*} data - Dados da resposta
 * @param {string} [message='Sucesso'] - Mensagem opcional
 * @returns {object} Resposta formatada
 */
export function createSuccessResponse(data, message = "Sucesso") {
    return {
        success: true,
        message,
        data,
        timestamp: new Date().toISOString(),
    };
}

/**
 * Cria resposta de erro padronizada.
 * @param {string} message - Mensagem de erro
 * @param {string} [code='INTERNAL_ERROR'] - Código de erro
 * @param {*} [details] - Detalhes adicionais do erro
 * @returns {object} Resposta de erro formatada
 */
export function createErrorResponse(message, code = "INTERNAL_ERROR", details = null) {
    return {
        success: false,
        message,
        code,
        details,
        timestamp: new Date().toISOString(),
    };
}

/**
 * Cria resposta paginada padronizada.
 * @param {*[]} data - Array de dados
 * @param {number} total - Total de registros
 * @param {number} page - Página atual
 * @param {number} limit - Limite por página
 * @param {string} [message='Sucesso'] - Mensagem opcional
 * @returns {object} Resposta paginada formatada
 */
export function createPaginatedResponse(data, total, page, limit, message = "Sucesso") {
    return {
        success: true,
        message,
        data,
        pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit),
        },
        timestamp: new Date().toISOString(),
    };
}
