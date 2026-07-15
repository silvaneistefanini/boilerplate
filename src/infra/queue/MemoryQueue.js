/**
 * @fileoverview Implementação em memória de IQueue.
 *
 * Decisão arquitetural: Fila em memória para desenvolvimento.
 * Pronto para BullMQ, RabbitMQ, AWS SQS futuramente.
 */

import { IQueue } from "../../core/interfaces/IQueue.js";

export class MemoryQueue extends IQueue {
    constructor() {
        super();
        this.queues = new Map();
    }

    async enqueue(queueName, payload, _options = {}) {
        if (!this.queues.has(queueName)) {
            this.queues.set(queueName, []);
        }
        const message = {
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            payload,
            createdAt: new Date().toISOString(),
        };
        this.queues.get(queueName).push(message);
        return message;
    }

    async dequeue(queueName) {
        const queue = this.queues.get(queueName) || [];
        return queue.shift() || null;
    }

    async acknowledge(_queueName, _messageId) {
        // Em memória, a remoção já ocorreu no dequeue
        return true;
    }

    async getQueueSize(queueName) {
        return (this.queues.get(queueName) || []).length;
    }
}
