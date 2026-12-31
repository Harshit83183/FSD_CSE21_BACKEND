// Run with node --test node-practice/async/078-verify-cleanup-after-rejection.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Verify cleanup after rejection", async () => {
    let busy = true;
    const job = Promise.reject(new Error("Offline")).finally(() => { busy = false; });
    await assert.rejects(job, /Offline/);
    assert.equal(busy, false);
});
