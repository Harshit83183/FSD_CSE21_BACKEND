// Run with node --test node-practice/paths/014-compute-a-relative-import-path.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Compute a relative import path", () => {
    const link = path.posix.relative("/app/routes", "/app/lib/user.js");
    assert.equal(link, "../lib/user.js");
});
