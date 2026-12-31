// Run with node --test node-practice/buffers/024-combine-response-chunks.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Combine response chunks", () => {
    const chunks = [Buffer.from("node"), Buffer.from(".js")];
    assert.equal(Buffer.concat(chunks).toString(), "node.js");
});
