// Run with node --test node-practice/paths/016-change-a-report-extension.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

test("Change a report extension", () => {
    const { dir, name } = path.posix.parse("/out/report.csv");
    assert.equal(path.posix.format({ dir, name, ext: ".json" }), "/out/report.json");
});
