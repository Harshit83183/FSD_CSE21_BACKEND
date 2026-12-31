// Run with node --test node-practice/events/040-consume-events-with-an-async-iterator.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Consume events with an async iterator", async () => {
    const bus = new events.EventEmitter();
    const updates = events.on(bus, "update");
    bus.emit("update", 7);
    for await (const [value] of updates) {
        assert.equal(value, 7);
        break;
    }
    assert.equal(bus.listenerCount("update"), 0);
});
