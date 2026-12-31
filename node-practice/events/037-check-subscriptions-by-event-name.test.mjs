// Run with node --test node-practice/events/037-check-subscriptions-by-event-name.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Check subscriptions by event name", () => {
    const bus = new events.EventEmitter();
    bus.on("tick", () => {});
    bus.once("end", () => {});
    assert.deepEqual(bus.eventNames(), ["tick", "end"]);
});
