// Run with node --test node-practice/urls/004-replace-duplicate-page-numbers.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Replace duplicate page numbers", () => {
    const params = new URLSearchParams("page=2&page=3");
    params.set("page", "4");
    assert.deepEqual(params.getAll("page"), ["4"]);
});
