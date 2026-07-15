/**
 * @fileoverview Manipulador de Async para capturar erros em controllers async.
 *
 * Decisão arquitetural: Express não captura erros em funções async
 * automaticamente. Este wrapper elimina a necessidade de try/catch
 * em cada controller, mantendo o código limpo e DRY.
 *
 * Vantagens: Código mais limpo, tratamento de erro centralizado.
 * Desvantagens: Stack trace ligeiramente diferente (aceitável).
 */

/**
 * Wrapper para funções async de controllers Express.
 * Captura erros e os encaminha ao manipulador de erros global.
 *
 * @param {Function} fn - Função async do controller
 * @returns {Function} Middleware Express
 */
export function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}
