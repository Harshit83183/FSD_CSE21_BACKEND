// Run with node --test node-practice/data/092-select-public-fields-for-a-json-response.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Select public fields for a JSON response", () => {
    const user = { id: 7, name: "Riya", internalNote: "pending" };
    const json = JSON.stringify(user, ["id", "name"]);
    assert.deepEqual(JSON.parse(json), { id: 7, name: "Riya" });
});
