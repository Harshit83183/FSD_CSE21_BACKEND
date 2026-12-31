// Run with node --test node-practice/paths/019-resolve-a-path-from-a-fixed-root.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Resolve a path from a fixed root", () => {
    const output = path.posix.resolve("/srv", "data", "../logs");
    assert.equal(output, "/srv/logs");
});
