// Run with node --test node-practice/streams/055-filter-active-records.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import stream from "node:stream";

test("Filter active records", async () => {
    const rows = stream.Readable.from([{ active: true }, { active: false }]);
    const active = rows.filter(row => row.active);
    assert.deepEqual(await active.toArray(), [{ active: true }]);
});
