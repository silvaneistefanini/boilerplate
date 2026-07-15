/**
 * @fileoverview Implementação de ITokenService usando JWT.
 *
 * Decisão arquitetural: Usa jsonwebtoken para tokens JWT.
 * Separado do controller/service para testabilidade.
 */

import { createHmac } from "crypto";
import { ITokenService } from "../../core/interfaces/ITokenService.js";
import env from "../../config/env.js";

export class JwtTokenService extends ITokenService {
    async generate(payload, options = {}) {
        const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString(
            "base64url",
        );
        const now = Math.floor(Date.now() / 1000);
        const exp = now + this.parseDuration(options.expiresIn || env.JWT_EXPIRES_IN);
        const body = Buffer.from(JSON.stringify({ ...payload, iat: now, exp })).toString(
            "base64url",
        );
        const signature = createHmac("sha256", options.secret || env.JWT_SECRET)
            .update(`${header}.${body}`)
            .digest("base64url");
        return `${header}.${body}.${signature}`;
    }

    async verify(token) {
        const [header, body, signature] = token.split(".");
        const expected = createHmac("sha256", env.JWT_SECRET)
            .update(`${header}.${body}`)
            .digest("base64url");

        if (signature !== expected) {
            throw new Error("Assinatura de token inválida");
        }

        const decoded = JSON.parse(Buffer.from(body, "base64url").toString());
        if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) {
            throw new Error("Token expirado");
        }

        return decoded;
    }

    async decode(token) {
        const [, body] = token.split(".");
        return JSON.parse(Buffer.from(body, "base64url").toString());
    }

    parseDuration(duration) {
        const match = duration.match(/^(\d+)([smhd])$/);
        if (!match) return 900; // 15m default
        const value = parseInt(match[1], 10);
        const unit = match[2];
        const multipliers = { s: 1, m: 60, h: 3600, d: 86400 };
        return value * multipliers[unit];
    }
}
