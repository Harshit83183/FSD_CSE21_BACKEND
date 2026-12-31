// Run with node --test node-practice/streams/052-transform-text-to-uppercase.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import stream from "node:stream";

test("Transform text to uppercase", () => {
    const upper = new stream.Transform({
        transform(chunk, encoding, done) {
            done(null, chunk.toString().toUpperCase());
        }
    });
    upper.end("hello");
    assert.equal(upper.read().toString(), "HELLO");
});
