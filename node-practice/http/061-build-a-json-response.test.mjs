// Run with node --test node-practice/http/061-build-a-json-response.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Build a JSON response", async () => {
    const response = Response.json({ id: 7 }, { status: 201 });
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), { id: 7 });
});
