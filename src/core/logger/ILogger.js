/**
 * @fileoverview Interface abstrata do Logger.
 *
 * Decisão arquitetural: Definir uma interface permite trocar
 * a implementação (Pino, Winston, Bunyan) sem impactar o código.
 *
 * Segue o princípio da Inversão de Dependência (DIP - SOLID).
 */

/**
 * Interface do Logger.
 * Todas as implementações devem seguir este contrato.
 */
export class ILogger {
    trace(msg, ...args) {
        throw new Error("Não implementado");
    }
    debug(msg, ...args) {
        throw new Error("Não implementado");
    }
    info(msg, ...args) {
        throw new Error("Não implementado");
    }
    warn(msg, ...args) {
        throw new Error("Não implementado");
    }
    error(msg, ...args) {
        throw new Error("Não implementado");
    }
    fatal(msg, ...args) {
        throw new Error("Não implementado");
    }
    child(bindings) {
        throw new Error("Não implementado");
    }
}
