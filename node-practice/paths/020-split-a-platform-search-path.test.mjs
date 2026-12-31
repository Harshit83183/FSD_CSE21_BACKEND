// Run with node --test node-practice/paths/020-split-a-platform-search-path.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Split a platform search path", () => {
    const list = ["bin", "tools"].join(path.delimiter);
    assert.deepEqual(list.split(path.delimiter), ["bin", "tools"]);
});
