// Run with node --test node-practice/files/049-handle-a-missing-file.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Handle a missing file", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.txt");
    await assert.rejects(fs.readFile(file), { code: "ENOENT" });
});
