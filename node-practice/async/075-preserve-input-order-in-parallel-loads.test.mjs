// Run with node --test node-practice/async/075-preserve-input-order-in-parallel-loads.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Preserve input order in parallel loads", async () => {
    const slow = new Promise(resolve => setImmediate(() => resolve("first")));
    const fast = Promise.resolve("second");
    assert.deepEqual(await Promise.all([slow, fast]), ["first", "second"]);
});
