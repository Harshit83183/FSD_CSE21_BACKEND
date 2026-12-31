// Run with node --test node-practice/http/067-handle-malformed-json.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Handle malformed JSON", async () => {
    const response = new Response("{bad}");
    await assert.rejects(response.json(), SyntaxError);
});
