// Run with node --test node-practice/buffers/026-write-a-little-endian-record.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Write a little endian record", () => {
    const record = Buffer.alloc(4);
    record.writeUInt32LE(256);
    assert.deepEqual([...record], [0, 1, 0, 0]);
});
