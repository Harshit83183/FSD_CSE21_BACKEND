// Run with node --test node-practice/data/096-paginate-an-array-of-records.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Paginate an array of records", () => {
    function page(rows, number, size) {
        const start = (number - 1) * size;
        return rows.slice(start, start + size);
    }
    assert.deepEqual(page([1, 2, 3], 2, 2), [3]);
    assert.deepEqual(page([1, 2, 3], 3, 2), []);
});
