// Run with node --test node-practice/async/080-isolate-request-context-across-tasks.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import hooks from "node:async_hooks";

test("Isolate request context across tasks", async () => {
    const context = new hooks.AsyncLocalStorage();
    const read = id => context.run(id, async () => {
        await Promise.resolve();
        return context.getStore();
    });
    assert.deepEqual(await Promise.all([read("a"), read("b")]), ["a", "b"]);
    assert.equal(context.getStore(), undefined);
});
