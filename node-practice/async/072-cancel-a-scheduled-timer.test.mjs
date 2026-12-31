// Run with node --test node-practice/async/072-cancel-a-scheduled-timer.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import timers from "node:timers/promises";

test("Cancel a scheduled timer", async () => {
    const controller = new AbortController();
    const task = timers.setTimeout(1000, "late", { signal: controller.signal });
    controller.abort();
    await assert.rejects(task, { name: "AbortError" });
});
