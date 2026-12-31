// Run with node --test node-practice/urls/002-resolve-a-relative-api-link.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Resolve a relative API link", () => {
    const next = new URL("../orders", "https://example.org/api/users/");
    assert.equal(next.pathname, "/api/orders");
});
