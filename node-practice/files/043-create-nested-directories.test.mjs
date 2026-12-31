// Run with node --test node-practice/files/043-create-nested-directories.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Create nested directories", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const nested = path.join(dir, "assets", "images");
    await fs.mkdir(nested, { recursive: true });
    assert.ok((await fs.stat(nested)).isDirectory());
});
