/**
 * @fileoverview Interface abstrata de Storage.
 */

export class IStorage {
    async upload(key, data, options = {}) {
        throw new Error("Not implemented");
    }
    async download(key) {
        throw new Error("Not implemented");
    }
    async delete(key) {
        throw new Error("Not implemented");
    }
    async exists(key) {
        throw new Error("Not implemented");
    }
    async getUrl(key, expiresIn) {
        throw new Error("Not implemented");
    }
}
