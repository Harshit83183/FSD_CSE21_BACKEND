// Run with node --test node-practice/buffers/029-locate-a-line-separator.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Locate a line separator", () => {
    const data = Buffer.from("first\nsecond");
    const end = data.indexOf("\n");
    assert.equal(data.toString("utf8", 0, end), "first");
});
