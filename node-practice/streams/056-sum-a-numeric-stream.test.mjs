// Run with node --test node-practice/streams/056-sum-a-numeric-stream.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import stream from "node:stream";

test("Sum a numeric stream", async () => {
    const prices = stream.Readable.from([10, 20, 30]);
    assert.equal(await prices.reduce((sum, price) => sum + price, 0), 60);
});
