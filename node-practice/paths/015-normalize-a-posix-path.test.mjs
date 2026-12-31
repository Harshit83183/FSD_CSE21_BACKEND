// Run with node --test node-practice/paths/015-normalize-a-posix-path.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Normalize a POSIX path", () => {
    const clean = path.posix.normalize("/api//v1/../v2/./users");
    assert.equal(clean, "/api/v2/users");
});
