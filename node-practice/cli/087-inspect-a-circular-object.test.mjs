// Run with node --test node-practice/cli/087-inspect-a-circular-object.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import util from "node:util";

test("Inspect a circular object", () => {
    const item = { name: "root" };
    item.parent = item;
    const output = util.inspect(item, { colors: false });
    assert.match(output, /Circular/);
});
