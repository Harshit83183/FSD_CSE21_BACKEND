// Run with node --test node-practice/cli/082-support-a-short-verbose-flag.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import util from "node:util";

test("Support a short verbose flag", () => {
    const { values } = util.parseArgs({
        args: ["-v"],
        options: { verbose: { type: "boolean", short: "v" } }
    });
    assert.equal(values.verbose, true);
});
