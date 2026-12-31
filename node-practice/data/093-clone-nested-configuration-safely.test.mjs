// Run with node --test node-practice/data/093-clone-nested-configuration-safely.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Clone nested configuration safely", () => {
    const defaults = { api: { retries: 2 } };
    const config = structuredClone(defaults);
    config.api.retries = 4;
    assert.equal(defaults.api.retries, 2);
});
