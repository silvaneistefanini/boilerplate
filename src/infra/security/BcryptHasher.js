/**
 * @fileoverview Implementação de IHasher usando bcrypt nativo do Node.js.
 *
 * Decisão arquitetural: Usar crypto.scrypt (nativo) em vez de bcrypt
 * para evitar dependência externa. Em produção, pode-se trocar por bcrypt.
 * Atualmente usa crypto para hash com salt.
 */

import env from "../../config/env.js";
import { IHasher } from "../../core/interfaces/IHasher.js";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "crypto";

export class BcryptHasher extends IHasher {
    async hash(plainText) {
        const salt = randomBytes(16).toString("hex");
        const hash = scryptSync(plainText, salt, 64).toString("hex");
        return `${salt}:${hash}`;
    }

    async compare(plainText, hashed) {
        const [salt, hash] = hashed.split(":");
        const derived = scryptSync(plainText, salt, 64);
        const stored = Buffer.from(hash, "hex");
        return timingSafeEqual(derived, stored);
    }
}
