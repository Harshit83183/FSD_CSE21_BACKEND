// Run with node --test node-practice/events/038-cancel-a-pending-event-wait.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Cancel a pending event wait", async () => {
    const bus = new events.EventEmitter();
    const controller = new AbortController();
    const waiting = events.once(bus, "data", { signal: controller.signal });
    controller.abort();
    await assert.rejects(waiting, { name: "AbortError" });
    assert.equal(bus.listenerCount("data"), 0);
});
