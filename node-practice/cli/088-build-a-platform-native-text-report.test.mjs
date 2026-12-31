// Run with node --test node-practice/cli/088-build-a-platform-native-text-report.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import os from "node:os";

test("Build a platform native text report", () => {
    const report = ["Name,Score", "Riya,90"].join(os.EOL);
    assert.deepEqual(report.split(os.EOL), ["Name,Score", "Riya,90"]);
});
