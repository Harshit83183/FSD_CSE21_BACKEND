// Run with node --test node-practice/urls/003-encode-a-search-phrase.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Encode a search phrase", () => {
    const query = new URLSearchParams({ q: "C++ books" });
    assert.equal(query.toString(), "q=C%2B%2B+books");
});
