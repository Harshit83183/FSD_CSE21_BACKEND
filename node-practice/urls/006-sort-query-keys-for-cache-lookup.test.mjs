// Run with node --test node-practice/urls/006-sort-query-keys-for-cache-lookup.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Sort query keys for cache lookup", () => {
    const params = new URLSearchParams("z=3&a=2&a=1");
    params.sort();
    assert.equal(params.toString(), "a=2&a=1&z=3");
});
