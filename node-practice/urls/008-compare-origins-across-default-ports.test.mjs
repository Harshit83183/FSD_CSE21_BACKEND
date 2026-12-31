// Run with node --test node-practice/urls/008-compare-origins-across-default-ports.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Compare origins across default ports", () => {
    const api = new URL("https://example.org:443/api");
    assert.equal(api.origin, "https://example.org");
});
