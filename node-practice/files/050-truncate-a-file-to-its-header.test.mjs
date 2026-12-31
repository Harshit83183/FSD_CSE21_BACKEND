// Run with node --test node-practice/files/050-truncate-a-file-to-its-header.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Truncate a file to its header", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.txt");
    await fs.writeFile(file, "ID:123");
    await fs.truncate(file, 3);
    assert.equal(await fs.readFile(file, "utf8"), "ID:");
});
