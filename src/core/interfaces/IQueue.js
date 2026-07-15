/**
 * @fileoverview Interface abstrata de Queue (Fila).
 */

export class IQueue {
    async enqueue(queueName, payload, options = {}) {
        throw new Error("Not implemented");
    }
    async dequeue(queueName) {
        throw new Error("Not implemented");
    }
    async acknowledge(queueName, messageId) {
        throw new Error("Not implemented");
    }
    async getQueueSize(queueName) {
        throw new Error("Not implemented");
    }
}
