// Run with node --test node-practice/data/097-count-responses-by-status-code.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Count responses by status code", () => {
    const counts = new Map();
    for (const code of [200, 404, 200]) {
        counts.set(code, (counts.get(code) ?? 0) + 1);
    }
    assert.deepEqual(Object.fromEntries(counts), { 200: 2, 404: 1 });
});
