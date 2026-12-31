// Run with node --test node-practice/buffers/021-measure-utf-8-payload-size.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Measure UTF-8 payload size", () => {
    const label = "₹";
    assert.equal(label.length, 1);
    assert.equal(Buffer.byteLength(label), 3);
});
