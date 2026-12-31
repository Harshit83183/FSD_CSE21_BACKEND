// Run with node --test node-practice/streams/051-collect-streamed-words.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import stream from "node:stream";

test("Collect streamed words", async () => {
    const input = stream.Readable.from(["Hello", "Node"]);
    const parts = [];
    for await (const word of input) parts.push(word);
    assert.equal(parts.join(" "), "Hello Node");
});
