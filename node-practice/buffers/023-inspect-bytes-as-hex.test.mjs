// Run with node --test node-practice/buffers/023-inspect-bytes-as-hex.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Inspect bytes as hex", () => {
    const bytes = Buffer.from([0, 15, 255]);
    assert.equal(bytes.toString("hex"), "000fff");
});
