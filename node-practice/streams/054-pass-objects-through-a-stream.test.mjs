// Run with node --test node-practice/streams/054-pass-objects-through-a-stream.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import stream from "node:stream";

test("Pass objects through a stream", () => {
    const channel = new stream.PassThrough({ objectMode: true });
    channel.end({ id: 12 });
    assert.deepEqual(channel.read(), { id: 12 });
});
