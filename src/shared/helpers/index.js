/**
 * @fileoverview Helpers reutilizáveis.
 */

/**
 * Remove campos undefined/null de um objeto.
 * @param {object} obj
 * @returns {object}
 */
export function removeNulls(obj) {
    return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null));
}

/**
 * Gera um slug a partir de uma string.
 * @param {string} str
 * @returns {string}
 */
export function slugify(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
}

/**
 * Pagina um array.
 * @template T
 * @param {T[]} items
 * @param {number} page
 * @param {number} limit
 * @returns {{
 * data: T[],
 * meta: { page: number, limit: number, total: number, totalPages: number }
 * }}
 */
export function paginateArray(items, page, limit) {
    const total = items.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const data = items.slice(start, start + limit);

    return {
        data,
        meta: { page, limit, total, totalPages },
    };
}
