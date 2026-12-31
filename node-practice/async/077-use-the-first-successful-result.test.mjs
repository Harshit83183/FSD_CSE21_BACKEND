// Run with node --test node-practice/async/077-use-the-first-successful-result.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Use the first successful result", async () => {
    const failed = Promise.reject(new Error("Unavailable"));
    const cached = Promise.resolve("cached result");
    assert.equal(await Promise.any([failed, cached]), "cached result");
});
