// Run with node --test node-practice/data/094-index-users-by-numeric-id.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Index users by numeric ID", () => {
    const users = [{ id: 1, name: "Dev" }, { id: 3, name: "Raj" }];
    const index = new Map(users.map(user => [user.id, user]));
    assert.equal(index.get(3).name, "Raj");
    assert.equal(index.has(2), false);
});
