// Run with node --test node-practice/data/091-parse-a-json-date-field.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Parse a JSON date field", () => {
    const data = JSON.parse('{"created":"2026-01-01T00:00:00Z"}', (key, value) => {
        return key === "created" ? new Date(value) : value;
    });
    assert.equal(data.created.getUTCFullYear(), 2026);
});
