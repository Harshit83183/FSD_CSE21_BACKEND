// Run with node --test node-practice/streams/053-count-bytes-in-a-writable-sink.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import stream from "node:stream";

test("Count bytes in a writable sink", async () => {
    let size = 0;
    const sink = new stream.Writable({
        write(chunk, encoding, done) {
            size += chunk.length;
            done();
        }
    });
    await stream.promises.pipeline(stream.Readable.from(["abc", "de"]), sink);
    assert.equal(size, 5);
});
