// Run with node --test node-practice/buffers/025-read-a-network-byte-order-integer.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Read a network byte order integer", () => {
    const header = Buffer.from([1, 2]);
    assert.equal(header.readUInt16BE(0), 258);
});
