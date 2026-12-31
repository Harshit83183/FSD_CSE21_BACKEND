// Run with node --test node-practice/http/070-reject-a-get-request-with-a-body.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Reject a GET request with a body", () => {
    assert.throws(() => new Request("https://example.org", {
        method: "GET", body: "invalid"
    }), TypeError);
});
