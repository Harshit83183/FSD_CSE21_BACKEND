// Run with node --test node-practice/buffers/027-observe-shared-buffer-views.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Observe shared buffer views", () => {
    const bytes = Buffer.from("cat");
    const view = bytes.subarray(0, 1);
    view[0] = 98;
    assert.equal(bytes.toString(), "bat");
});
