// Run with node --test node-practice/async/073-yield-to-the-event-loop.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import timers from "node:timers/promises";

test("Yield to the event loop", async () => {
    const order = [];
    queueMicrotask(() => order.push("microtask"));
    await timers.setImmediate();
    order.push("immediate");
    assert.deepEqual(order, ["microtask", "immediate"]);
});
