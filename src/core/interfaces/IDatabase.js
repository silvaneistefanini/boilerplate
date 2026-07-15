/**
 * @fileoverview Interface abstrata de Banco de Dados.
 *
 * Decisão arquitetural: Abstração que permite trocar o banco
 * (PostgreSQL, MongoDB, etc.) sem alterar regras de negócio.
 *
 * Segue Repository Pattern + DIP (SOLID).
 */

/**
 * Interface de conexão com banco de dados.
 */
export class IDatabase {
    async connect() {
        throw new Error("Not implemented");
    }
    async disconnect() {
        throw new Error("Not implemented");
    }
    async query(sql, params) {
        throw new Error("Not implemented");
    }
    async transaction(fn) {
        throw new Error("Not implemented");
    }
}
