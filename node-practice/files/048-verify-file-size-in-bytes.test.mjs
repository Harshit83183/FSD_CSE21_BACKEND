// Run with node --test node-practice/files/048-verify-file-size-in-bytes.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Verify file size in bytes", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.txt");
    await fs.writeFile(file, "₹50");
    assert.equal((await fs.stat(file)).size, 5);
});
