// Run with node --test node-practice/events/033-unsubscribe-a-specific-listener.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Unsubscribe a specific listener", () => {
    const bus = new events.EventEmitter();
    const listener = () => assert.fail("Unexpected event");
    bus.on("change", listener);
    bus.off("change", listener);
    assert.equal(bus.emit("change"), false);
});
