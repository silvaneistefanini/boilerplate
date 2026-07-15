/**
 * @fileoverview Implementação em memória de ICache.
 *
 * Decisão arquitetural: Implementação simples para desenvolvimento
 * e testes. Pronto para substituição por Redis futuramente.
 */

import { ICache } from "../../core/interfaces/ICache.js";

export class MemoryCache extends ICache {
    constructor() {
        super();
        this.store = new Map();
        this.timers = new Map();
    }

    async get(key) {
        return this.store.get(key) ?? null;
    }

    async set(key, value, ttl) {
        this.store.set(key, value);

        if (ttl) {
            if (this.timers.has(key)) {
                clearTimeout(this.timers.get(key));
            }
            this.timers.set(
                key,
                setTimeout(() => this.delete(key), ttl * 1000),
            );
        }
    }

    async delete(key) {
        this.store.delete(key);
        if (this.timers.has(key)) {
            clearTimeout(this.timers.get(key));
            this.timers.delete(key);
        }
    }

    async flush() {
        this.store.clear();
        this.timers.forEach((timer) => clearTimeout(timer));
        this.timers.clear();
    }

    async has(key) {
        return this.store.has(key);
    }
}
