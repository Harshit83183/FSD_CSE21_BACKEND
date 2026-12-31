// Run with node --test node-practice/cli/084-separate-filenames-from-options.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import util from "node:util";

test("Separate filenames from options", () => {
    const { positionals } = util.parseArgs({
        args: ["--", "-draft.txt", "notes.txt"],
        allowPositionals: true
    });
    assert.deepEqual(positionals, ["-draft.txt", "notes.txt"]);
});
