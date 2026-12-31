// Run with node --test node-practice/http/064-clone-a-response-before-consuming-it.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Clone a response before consuming it", async () => {
    const original = new Response("saved");
    const copy = original.clone();
    assert.equal(await original.text(), await copy.text());
});
