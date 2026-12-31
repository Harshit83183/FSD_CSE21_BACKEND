// Run with node --test node-practice/async/079-convert-a-callback-into-a-promise.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import util from "node:util";

test("Convert a callback into a promise", async () => {
    function double(value, done) {
        setImmediate(done, null, value * 2);
    }
    const doubleAsync = util.promisify(double);
    assert.equal(await doubleAsync(6), 12);
});
