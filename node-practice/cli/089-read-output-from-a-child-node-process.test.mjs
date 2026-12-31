// Run with node --test node-practice/cli/089-read-output-from-a-child-node-process.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import child from "node:child_process";

test("Read output from a child Node process", () => {
    const output = child.execFileSync(process.execPath, ["-p", "6 * 7"], {
        encoding: "utf8"
    });
    assert.equal(output.trim(), "42");
});
