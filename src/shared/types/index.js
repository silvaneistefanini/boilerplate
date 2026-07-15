/**
 * @fileoverview Tipos compartilhados (JSDoc).
 */

/**
 * @typedef {Object} PaginationOptions
 * @property {number} page
 * @property {number} limit
 */

/**
 * @typedef {Object} PaginatedResult<T>
 * @property {T[]} data
 * @property {Object} meta
 * @property {number} meta.page
 * @property {number} meta.limit
 * @property {number} meta.total
 * @property {number} meta.totalPages
 */

/**
 * @typedef {Object} ApiResponse<T>
 * @property {boolean} success
 * @property {string} message
 * @property {T} [data]
 * @property {Object} [meta]
 * @property {string} timestamp
 */

export {};
