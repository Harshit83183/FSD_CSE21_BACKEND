// Run with node --test node-practice/cli/085-report-unknown-command-line-options.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import util from "node:util";

test("Report unknown command line options", () => {
    assert.throws(() => util.parseArgs({ args: ["--oops"], strict: true }), {
        code: "ERR_PARSE_ARGS_UNKNOWN_OPTION"
    });
});
