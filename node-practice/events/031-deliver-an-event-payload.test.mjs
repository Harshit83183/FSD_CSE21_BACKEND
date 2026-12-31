// Run with node --test node-practice/events/031-deliver-an-event-payload.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Deliver an event payload", () => {
    const bus = new events.EventEmitter();
    let received;
    bus.on("order", (id) => { received = id; });
    bus.emit("order", 42);
    assert.equal(received, 42);
});
