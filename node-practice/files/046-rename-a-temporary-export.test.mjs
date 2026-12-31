// Run with node --test node-practice/files/046-rename-a-temporary-export.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Rename a temporary export", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.tmp");
    await fs.writeFile(file, "id,name");
    const target = path.join(dir, "users.csv");
    await fs.rename(file, target);
    assert.deepEqual(await fs.readdir(dir), ["users.csv"]);
});
