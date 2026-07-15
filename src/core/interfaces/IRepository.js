/**
 * @fileoverview Interface abstrata de Repository.
 *
 * Decisão arquitetural: Define o contrato mínimo que todo
 * repository deve implementar. Permite mockar em testes
 * e trocar implementações.
 */

/**
 * Interface base de Repository.
 * @template T - Tipo da entidade
 * @template ID - Tipo do identificador
 */
export class IRepository {
    async findAll(options = {}) {
        throw new Error("Não implementado");
    }
    async findById(id) {
        throw new Error("Não implementado");
    }
    async create(data) {
        throw new Error("Não implementado");
    }
    async update(id, data) {
        throw new Error("Não implementado");
    }
    async delete(id) {
        throw new Error("Não implementado");
    }
    async count(filter = {}) {
        throw new Error("Não implementado");
    }
}
