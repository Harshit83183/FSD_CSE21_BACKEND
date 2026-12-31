// Run with node --test node-practice/cli/086-format-a-request-log.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import util from "node:util";

test("Format a request log", () => {
    const line = util.format("%s %s %d", "GET", "/users", 200);
    assert.equal(line, "GET /users 200");
});
