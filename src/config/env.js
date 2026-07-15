/**
 * @fileoverview Configuração centralizada de variáveis de ambiente.
 *
 * Decisão arquitetural: Centralizar todas as variáveis de ambiente em um
 * único ponto de acesso garante:
 * - Validação única e consistente
 * - Valores padrão centralizados
 * - Segurança de tipos (via JSDoc)
 * - Facilidade de mock em testes
 *
 * Vantagens: Consistência, testabilidade, documentação implícita.
 * Desvantagens: Acoplamento com dotenv (mitigado pela abstração).
 */

import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

/**
 * Schema de validação das variáveis de ambiente usando Zod.
 * Garante que a aplicação não inicie com configurações inválidas.
 */
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().default(3000),
    API_VERSION: z.string().default("v1"),
    API_PREFIX: z.string().default("/api"),
    LOG_LEVEL: z.enum(["trace", "debug", "info", "warn", "error", "fatal"]).default("info"),
    LOG_PRETTY_PRINT: z.coerce.boolean().default(false),
    JWT_SECRET: z.string().min(32).default("default-jwt-secret-change-me-12345"),
    JWT_EXPIRES_IN: z.string().default("15m"),
    JWT_REFRESH_SECRET: z.string().min(32).default("default-refresh-secret-change-me-12345"),
    JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),
    API_KEY: z.string().min(16).default("default-api-key-change-me-123"),
    BCRYPT_SALT_ROUNDS: z.coerce.number().default(12),
});

/**
 * @type {z.infer<typeof envSchema>}
 */
const env = envSchema.parse(process.env);

export default env;
