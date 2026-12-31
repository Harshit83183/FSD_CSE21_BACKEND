// Run with node --test node-practice/cli/081-parse-a-named-cli-option.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import util from "node:util";

test("Parse a named CLI option", () => {
    const { values } = util.parseArgs({
        args: ["--port", "8080"],
        options: { port: { type: "string" } }
    });
    assert.equal(Number(values.port), 8080);
});
