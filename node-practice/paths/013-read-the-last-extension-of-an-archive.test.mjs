// Run with node --test node-practice/paths/013-read-the-last-extension-of-an-archive.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Read the last extension of an archive", () => {
    assert.equal(path.extname("logs.tar.gz"), ".gz");
    assert.equal(path.extname(".env"), "");
});
