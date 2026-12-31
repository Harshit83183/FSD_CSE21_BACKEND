// Run with node --test node-practice/async/071-resolve-a-delayed-value.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import timers from "node:timers/promises";

test("Resolve a delayed value", async () => {
    const value = await timers.setTimeout(1, "ready");
    assert.equal(value, "ready");
});
