// Run with node --test node-practice/files/042-append-log-lines-in-order.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("Append log lines in order", async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "practice-"));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const file = path.join(dir, "data.txt");
    await fs.appendFile(file, "start\n");
    await fs.appendFile(file, "end\n");
    assert.equal(await fs.readFile(file, "utf8"), "start\nend\n");
});
