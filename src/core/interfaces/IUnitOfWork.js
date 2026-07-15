/**
 * @fileoverview Interface de Unit of Work.
 *
 * Decisão arquitetural: Garante atomicidade de operações
 * em múltiplos repositories. Essencial para transações.
 */

export class IUnitOfWork {
    async begin() {
        throw new Error("Not implemented");
    }
    async commit() {
        throw new Error("Not implemented");
    }
    async rollback() {
        throw new Error("Not implemented");
    }
    getRepository(RepositoryClass) {
        throw new Error("Not implemented");
    }
}
