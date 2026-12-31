// Run with node --test node-practice/events/032-run-a-listener-only-once.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Run a listener only once", () => {
    const bus = new events.EventEmitter();
    let count = 0;
    bus.once("open", () => count++);
    bus.emit("open");
    bus.emit("open");
    assert.equal(count, 1);
});
