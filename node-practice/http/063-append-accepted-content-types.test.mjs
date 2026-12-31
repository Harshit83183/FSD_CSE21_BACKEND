// Run with node --test node-practice/http/063-append-accepted-content-types.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Append accepted content types", () => {
    const headers = new Headers({ Accept: "text/plain" });
    headers.append("Accept", "application/json");
    assert.equal(headers.get("Accept"), "text/plain, application/json");
});
