/**
 * @fileoverview Repository do módulo Saúde.
 *
 * Decisão arquitetural: Repository abstrai a persistência.
 * Neste caso, não há persistência real — apenas retorna dados
 * do sistema. Demonstra o padrão para módulos futuros.
 */

import { IRepository } from "../../../core/interfaces/IRepository.js";

export class HealthRepository extends IRepository {
    /**
     * Retorna informações de saúde do sistema.
     * @returns {Promise<Object>}
     */
    async getSystemHealth() {
        return {
            status: "healthy",
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            version: process.env.npm_package_version || "1.0.0",
            environment: process.env.NODE_ENV || "development",
        };
    }

    // Implementações obrigatórias da interface (não aplicáveis aqui)
    async findAll() {
        return [];
    }
    async findById() {
        return null;
    }
    async create() {
        return null;
    }
    async update() {
        return null;
    }
    async delete() {
        return false;
    }
    async count() {
        return 0;
    }
}
