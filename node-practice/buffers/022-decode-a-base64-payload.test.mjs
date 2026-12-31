// Run with node --test node-practice/buffers/022-decode-a-base64-payload.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Decode a base64 payload", () => {
    const bytes = Buffer.from("SGVsbG8=", "base64");
    assert.equal(bytes.toString(), "Hello");
});
