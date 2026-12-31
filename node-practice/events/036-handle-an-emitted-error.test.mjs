// Run with node --test node-practice/events/036-handle-an-emitted-error.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Handle an emitted error", () => {
    const bus = new events.EventEmitter();
    let message;
    bus.on("error", (err) => { message = err.message; });
    bus.emit("error", new Error("Offline"));
    assert.equal(message, "Offline");
});
