// Run with node --test node-practice/streams/060-decode-a-split-utf-8-character.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import decoder from "node:string_decoder";

test("Decode a split UTF-8 character", () => {
    const reader = new decoder.StringDecoder("utf8");
    const bytes = Buffer.from("₹");
    assert.equal(reader.write(bytes.subarray(0, 1)), "");
    assert.equal(reader.end(bytes.subarray(1)), "₹");
});
