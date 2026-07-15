/**
 * @fileoverview Implementação em memória de IStorage.
 *
 * Decisão arquitetural: Storage em memória para desenvolvimento.
 * Pronto para S3, MinIO, Cloudinary futuramente.
 */

import { IStorage } from "../../core/interfaces/IStorage.js";

export class MemoryStorage extends IStorage {
    constructor() {
        super();
        this.store = new Map();
    }

    async upload(key, data, options = {}) {
        this.store.set(key, { data, options, uploadedAt: new Date().toISOString() });
        return { key, url: `memory://${key}` };
    }

    async download(key) {
        const item = this.store.get(key);
        return item ? item.data : null;
    }

    async delete(key) {
        this.store.delete(key);
        return true;
    }

    async exists(key) {
        return this.store.has(key);
    }

    async getUrl(key, _expiresIn) {
        return `memory://${key}`;
    }
}
