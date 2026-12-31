// Run with node --test node-practice/urls/001-read-repeated-query-filters.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Read repeated query filters", () => {
    const url = new URL("https://example.org/users?role=admin&role=editor");
    assert.deepEqual(url.searchParams.getAll("role"), ["admin", "editor"]);
});
