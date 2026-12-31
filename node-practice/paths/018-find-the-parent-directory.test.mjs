// Run with node --test node-practice/paths/018-find-the-parent-directory.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Find the parent directory", () => {
    const parent = path.posix.dirname("/app/views/index.html");
    assert.equal(parent, "/app/views");
});
