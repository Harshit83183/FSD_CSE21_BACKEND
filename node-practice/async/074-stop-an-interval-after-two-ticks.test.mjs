// Run with node --test node-practice/async/074-stop-an-interval-after-two-ticks.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import timers from "node:timers/promises";

test("Stop an interval after two ticks", async () => {
    const ticks = [];
    for await (const tick of timers.setInterval(1, "tick")) {
        ticks.push(tick);
        if (ticks.length === 2) break;
    }
    assert.deepEqual(ticks, ["tick", "tick"]);
});
