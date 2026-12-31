// Run with node --test node-practice/files/044-list-only-regular-files.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("List only regular files", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.txt");
    await fs.mkdir(path.join(dir, "archive"));
    await fs.writeFile(file, "data");
    const items = await fs.readdir(dir, { withFileTypes: true });
    assert.deepEqual(items.filter(item => item.isFile()).map(item => item.name), ["data.txt"]);
});
