// Run with node --test node-practice/streams/057-limit-streamed-results.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import stream from "node:stream";

test("Limit streamed results", async () => {
    const input = stream.Readable.from([1, 2, 3, 4]);
    assert.deepEqual(await input.take(2).toArray(), [1, 2]);
});
