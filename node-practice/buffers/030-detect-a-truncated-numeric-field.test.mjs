// Run with node --test node-practice/buffers/030-detect-a-truncated-numeric-field.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Detect a truncated numeric field", () => {
    const data = Buffer.alloc(1);
    assert.throws(() => data.readUInt16BE(), RangeError);
});
