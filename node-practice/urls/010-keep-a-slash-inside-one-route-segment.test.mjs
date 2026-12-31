// Run with node --test node-practice/urls/010-keep-a-slash-inside-one-route-segment.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Keep a slash inside one route segment", () => {
    const id = "cs/21";
    const route = "/courses/" + encodeURIComponent(id);
    assert.equal(route, "/courses/cs%2F21");
});
