/**
 * @fileoverview Implementação em memória de IEventBus.
 *
 * Decisão arquitetural: Pub/Sub em memória para desenvolvimento.
 * Pronto para RabbitMQ, Kafka, AWS SNS futuramente.
 */

import { IEventBus } from "../../core/interfaces/IEventBus.js";

export class MemoryEventBus extends IEventBus {
    constructor() {
        super();
        this.subscribers = new Map();
    }

    async publish(event, payload) {
        const handlers = this.subscribers.get(event) || [];
        await Promise.all(handlers.map((handler) => handler(payload)));
    }

    async subscribe(event, handler) {
        if (!this.subscribers.has(event)) {
            this.subscribers.set(event, []);
        }
        this.subscribers.get(event).push(handler);
    }

    async unsubscribe(event, handler) {
        const handlers = this.subscribers.get(event) || [];
        const index = handlers.indexOf(handler);
        if (index > -1) {
            handlers.splice(index, 1);
        }
    }
}
