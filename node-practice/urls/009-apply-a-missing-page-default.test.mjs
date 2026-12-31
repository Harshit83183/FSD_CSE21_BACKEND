// Run with node --test node-practice/urls/009-apply-a-missing-page-default.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Apply a missing page default", () => {
    const params = new URLSearchParams("limit=5");
    const page = Number(params.get("page") ?? "1");
    assert.equal(page, 1);
});
