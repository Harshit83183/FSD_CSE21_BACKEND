// Run with node --test node-practice/cli/083-collect-multiple-command-line-tags.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import util from "node:util";

test("Collect multiple command line tags", () => {
    const { values } = util.parseArgs({
        args: ["--tag", "api", "--tag", "db"],
        options: { tag: { type: "string", multiple: true } }
    });
    assert.deepEqual(values.tag, ["api", "db"]);
});
