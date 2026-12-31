// Run with node --test node-practice/buffers/028-copy-bytes-independently.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Copy bytes independently", () => {
    const source = Buffer.from([1, 2]);
    const copy = Buffer.from(source);
    source[0] = 9;
    assert.equal(copy[0], 1);
});
