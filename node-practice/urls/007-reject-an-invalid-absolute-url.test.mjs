// Run with node --test node-practice/urls/007-reject-an-invalid-absolute-url.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Reject an invalid absolute URL", () => {
    assert.throws(() => new URL("/relative"), TypeError);
});
