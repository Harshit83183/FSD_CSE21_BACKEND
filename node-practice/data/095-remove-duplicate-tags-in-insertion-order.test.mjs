// Run with node --test node-practice/data/095-remove-duplicate-tags-in-insertion-order.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Remove duplicate tags in insertion order", () => {
    const tags = ["api", "db", "api"];
    assert.deepEqual([...new Set(tags)], ["api", "db"]);
});
