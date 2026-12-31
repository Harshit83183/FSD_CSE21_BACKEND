// Run with node --test node-practice/http/069-check-an-empty-response.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Check an empty response", () => {
    const result = new Response(null, { status: 204 });
    assert.ok(result.ok);
    assert.equal(result.body, null);
});
