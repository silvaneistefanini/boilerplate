/**
 * @fileoverview Interface abstrata de Cache.
 */

export class ICache {
    async get(key) {
        throw new Error("Not implemented");
    }
    async set(key, value, ttl) {
        throw new Error("Not implemented");
    }
    async delete(key) {
        throw new Error("Not implemented");
    }
    async flush() {
        throw new Error("Not implemented");
    }
    async has(key) {
        throw new Error("Not implemented");
    }
}
