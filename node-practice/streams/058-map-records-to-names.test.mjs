// Run with node --test node-practice/streams/058-map-records-to-names.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import stream from "node:stream";

test("Map records to names", async () => {
    const users = stream.Readable.from([{ name: "Riya" }, { name: "Aman" }]);
    assert.deepEqual(await users.map(user => user.name).toArray(), ["Riya", "Aman"]);
});
