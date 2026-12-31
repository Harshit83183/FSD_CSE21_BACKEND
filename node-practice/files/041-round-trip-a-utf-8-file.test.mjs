// Run with node --test node-practice/files/041-round-trip-a-utf-8-file.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Round trip a UTF-8 file", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.txt");
    await fs.writeFile(file, "Namaste 🌏");
    assert.equal(await fs.readFile(file, "utf8"), "Namaste 🌏");
});
