// Run with node --test node-practice/events/035-await-multiple-event-arguments.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Await multiple event arguments", async () => {
    const bus = new events.EventEmitter();
    const ready = events.once(bus, "ready");
    bus.emit("ready", 200, "OK");
    assert.deepEqual(await ready, [200, "OK"]);
});
