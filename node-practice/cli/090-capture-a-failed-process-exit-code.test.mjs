// Run with node --test node-practice/cli/090-capture-a-failed-process-exit-code.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import child from "node:child_process";

test("Capture a failed process exit code", () => {
    const result = child.spawnSync(process.execPath, ["-e", "process.exitCode = 2"]);
    assert.equal(result.status, 2);
    assert.equal(result.signal, null);
});
