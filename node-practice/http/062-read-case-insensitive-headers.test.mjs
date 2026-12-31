// Run with node --test node-practice/http/062-read-case-insensitive-headers.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Read case insensitive headers", () => {
    const headers = new Headers({ "Content-Type": "application/json" });
    assert.equal(headers.get("content-type"), "application/json");
});
