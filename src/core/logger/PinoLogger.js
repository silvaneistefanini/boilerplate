/**
 * @fileoverview Implementação do Logger usando Pino.
 *
 * Decisão arquitetural: Pino é o logger mais rápido do ecossistema
 * Node.js (benchmarks consistentes). Suporta structured logging nativo,
 * essencial para integração com ELK/Loki futuramente.
 *
 * Vantagens: Alta performance, structured logging, ecosystem maduro.
 * Desvantagens: API ligeiramente diferente de Winston (mitigado pela interface).
 */

import pino from "pino";

import env from "../../config/env.js";
import { ILogger } from "./ILogger.js";

/**
 * Configuração do Pino.
 * Em desenvolvimento usa versão legada para legibilidade.
 * Em produção usa JSON puro para ingestão em sistemas de log.
 */
const pinoConfig = {
    level: env.LOG_LEVEL,
    base: {
        pid: process.pid,
        env: env.NODE_ENV,
    },
    ...(env.LOG_PRETTY_PRINT && env.NODE_ENV === "development"
        ? {
              transport: {
                  target: "pino-pretty",
                  options: {
                      colorize: true,
                      translateTime: "SYS:standard",
                      ignore: "pid,hostname",
                  },
              },
          }
        : {}),
};

const pinoInstance = pino(pinoConfig);

/**
 * Implementação concreta do Logger com Pino.
 */
export class PinoLogger extends ILogger {
    constructor(instance = pinoInstance) {
        super();
        this.instance = instance;
    }

    trace(msg, ...args) {
        this.instance.trace(msg, ...args);
    }

    debug(msg, ...args) {
        this.instance.debug(msg, ...args);
    }

    info(msg, ...args) {
        this.instance.info(msg, ...args);
    }

    warn(msg, ...args) {
        this.instance.warn(msg, ...args);
    }

    error(msg, ...args) {
        this.instance.error(msg, ...args);
    }

    fatal(msg, ...args) {
        this.instance.fatal(msg, ...args);
    }

    child(bindings) {
        return new PinoLogger(this.instance.child(bindings));
    }
}

/**
 * Logger singleton da aplicação.
 */
export const logger = new PinoLogger();
