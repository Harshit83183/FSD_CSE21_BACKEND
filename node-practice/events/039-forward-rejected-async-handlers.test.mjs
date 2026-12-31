// Run with node --test node-practice/events/039-forward-rejected-async-handlers.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Forward rejected async handlers", async () => {
    const bus = new events.EventEmitter({ captureRejections: true });
    const failed = events.once(bus, "error");
    bus.on("load", async () => { throw new Error("Missing"); });
    bus.emit("load");
    const [error] = await failed;
    assert.equal(error.message, "Missing");
});
