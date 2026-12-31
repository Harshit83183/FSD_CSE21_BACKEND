// Run with node --test node-practice/http/068-check-a-redirect-location.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Check a redirect location", () => {
    const moved = Response.redirect("https://example.org/v2", 308);
    assert.equal(moved.headers.get("location"), "https://example.org/v2");
    assert.equal(moved.status, 308);
});
