// Run with node --test node-practice/urls/005-remove-tracking-parameters.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Remove tracking parameters", () => {
    const params = new URLSearchParams("id=8&utm_source=mail");
    params.delete("utm_source");
    assert.equal(params.toString(), "id=8");
});
