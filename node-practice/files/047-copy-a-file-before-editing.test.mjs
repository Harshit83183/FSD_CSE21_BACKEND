// Run with node --test node-practice/files/047-copy-a-file-before-editing.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Copy a file before editing", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.txt");
    const backup = file + ".bak";
    await fs.writeFile(file, "old");
    await fs.copyFile(file, backup);
    await fs.writeFile(file, "new");
    assert.equal(await fs.readFile(backup, "utf8"), "old");
});
