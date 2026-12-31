// Run with node --test node-practice/events/034-prioritize-a-validation-listener.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import events from "node:events";

test("Prioritize a validation listener", () => {
    const bus = new events.EventEmitter();
    const steps = [];
    bus.on("save", () => steps.push("save"));
    bus.prependListener("save", () => steps.push("validate"));
    bus.emit("save");
    assert.deepEqual(steps, ["validate", "save"]);
});
