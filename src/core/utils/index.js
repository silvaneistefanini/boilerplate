/**
 * @fileoverview Utilitários genéricos.
 */

/**
 * Gera um delay (sleep).
 * @param {number} ms - Milissegundos
 * @returns {Promise<void>}
 */
export function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Formata duração em milissegundos para string legível.
 * @param {number} ms - Milissegundos
 * @returns {string}
 */
export function formatDuration(ms) {
    if (ms < 1000) return `${Math.round(ms)}ms`;
    if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
    return `${(ms / 60000).toFixed(2)}min`;
}
