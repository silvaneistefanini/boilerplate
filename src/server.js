/**
 * @fileoverview Ponto de entrada da aplicação.
 *
 * Responsável por:
 * 1. Criar a instância do app
 * 2. Conectar a infraestrutura (banco, cache, filas)
 * 3. Iniciar o servidor HTTP
 * 4. Gerenciar encerramento gracioso
 */

import env from "./config/env.js";
import { createApp } from "./app.js";
import { logger } from "./core/logger/PinoLogger.js";

const app = createApp();

const server = app.listen(env.PORT, () => {
    logger.info(
        {
            port: env.PORT,
            env: env.NODE_ENV,
            version: env.API_VERSION,
        },
        `Servidor executando na porta ${env.PORT}`,
    );
});

// ============================================
// Encerramento Gracioso
// ============================================

function gracefulShutdown(signal) {
    logger.info({ signal }, "Sinal recebido, iniciando encerramento gracioso...");

    server.close(() => {
        logger.info("Servidor HTTP fechado");
        process.exit(0);
    });

    // Força encerramento após 30s
    setTimeout(() => {
        logger.error("Encerramento forçado após timeout");
        process.exit(1);
    }, 30000);
}

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

// Tratamento de erros não capturados
process.on("uncaughtException", (err) => {
    logger.fatal({ err }, "Uncaught exception");
    process.exit(1);
});

process.on("unhandledRejection", (reason) => {
    logger.fatal({ reason }, "Unhandled rejection");
    process.exit(1);
});
