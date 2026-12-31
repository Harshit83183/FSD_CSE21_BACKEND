// Run with node --test node-practice/http/065-guard-against-reading-a-body-twice.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Guard against reading a body twice", async () => {
    const response = new Response("once");
    await response.text();
    assert.equal(response.bodyUsed, true);
    await assert.rejects(response.text(), TypeError);
});
