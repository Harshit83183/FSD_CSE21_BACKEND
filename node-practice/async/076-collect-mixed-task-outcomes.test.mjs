// Run with node --test node-practice/async/076-collect-mixed-task-outcomes.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Collect mixed task outcomes", async () => {
    const tasks = [Promise.resolve(1), Promise.reject(new Error("Failed"))];
    const outcomes = await Promise.allSettled(tasks);
    assert.deepEqual(outcomes.map(item => item.status), ["fulfilled", "rejected"]);
});
