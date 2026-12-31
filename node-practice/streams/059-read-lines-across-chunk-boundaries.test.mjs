// Run with node --test node-practice/streams/059-read-lines-across-chunk-boundaries.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import readline from "node:readline";
import stream from "node:stream";

test("Read lines across chunk boundaries", async () => {
    const input = stream.Readable.from(["one\nt", "wo\r\nthree"]);
    const reader = readline.createInterface({ input, crlfDelay: Infinity });
    const lines = [];
    for await (const line of reader) lines.push(line);
    assert.deepEqual(lines, ["one", "two", "three"]);
});
