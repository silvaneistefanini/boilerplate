/**
 * @fileoverview Interface de Hashing (senhas).
 */

export class IHasher {
    async hash(plainText) {
        throw new Error("Not implemented");
    }
    async compare(plainText, hashed) {
        throw new Error("Not implemented");
    }
}
