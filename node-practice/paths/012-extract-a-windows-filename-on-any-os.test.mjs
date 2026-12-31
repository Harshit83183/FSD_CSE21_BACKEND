// Run with node --test node-practice/paths/012-extract-a-windows-filename-on-any-os.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Extract a Windows filename on any OS", () => {
    const file = path.win32.basename("C:/reports/sales.csv");
    assert.equal(file, "sales.csv");
});
