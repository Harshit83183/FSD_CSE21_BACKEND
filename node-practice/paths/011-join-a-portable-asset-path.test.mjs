// Run with node --test node-practice/paths/011-join-a-portable-asset-path.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Join a portable asset path", () => {
    const file = path.join("public", "images", "logo.svg");
    assert.deepEqual(file.split(path.sep), ["public", "images", "logo.svg"]);
});
