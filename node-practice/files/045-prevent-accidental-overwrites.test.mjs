// Run with node --test node-practice/files/045-prevent-accidental-overwrites.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Prevent accidental overwrites", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.txt");
    await fs.writeFile(file, "original");
    await assert.rejects(fs.writeFile(file, "new", { flag: "wx" }), { code: "EEXIST" });
    assert.equal(await fs.readFile(file, "utf8"), "original");
});
