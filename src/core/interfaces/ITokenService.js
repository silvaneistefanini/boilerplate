/**
 * @fileoverview Interface de Token Service (JWT).
 */

export class ITokenService {
    async generate(payload, options = {}) {
        throw new Error("Not implemented");
    }
    async verify(token) {
        throw new Error("Not implemented");
    }
    async decode(token) {
        throw new Error("Not implemented");
    }
}
