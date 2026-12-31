// Run with node --test node-practice/paths/017-identify-absolute-paths.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Identify absolute paths", () => {
    assert.ok(path.win32.isAbsolute("D:/files"));
    assert.equal(path.posix.isAbsolute("./files"), false);
});
