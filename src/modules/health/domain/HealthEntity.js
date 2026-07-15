/**
 * @fileoverview Entidade de domínio Saúde.
 *
 * Decisão arquitetural: Entidades de domínio encapsulam regras
 * de negócio e validações. São independentes de frameworks.
 */

export class HealthEntity {
    /**
     * @param {Object} params
     * @param {string} params.status
     * @param {string} params.timestamp
     * @param {number} params.uptime
     * @param {string} params.version
     * @param {string} params.environment
     */
    constructor({ status, timestamp, uptime, version, environment }) {
        this.status = status;
        this.timestamp = timestamp;
        this.uptime = uptime;
        this.version = version;
        this.environment = environment;
    }

    /**
     * Verifica se a API está saudável.
     * @returns {boolean}
     */
    isHealthy() {
        return this.status === "healthy";
    }

    /**
     * Formata o tempo de atividade para exibição legível.
     * @returns {string}
     */
    getFormattedUptime() {
        const seconds = Math.floor(this.uptime % 60);
        const minutes = Math.floor((this.uptime / 60) % 60);
        const hours = Math.floor((this.uptime / 3600) % 24);
        const days = Math.floor(this.uptime / 86400);
        return `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }
}
