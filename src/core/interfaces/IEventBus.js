/**
 * @fileoverview Interface abstrata de Event Bus.
 */

export class IEventBus {
    async publish(event, payload) {
        throw new Error("Not implemented");
    }
    async subscribe(event, handler) {
        throw new Error("Not implemented");
    }
    async unsubscribe(event, handler) {
        throw new Error("Not implemented");
    }
}
