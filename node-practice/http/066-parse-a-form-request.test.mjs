// Run with node --test node-practice/http/066-parse-a-form-request.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

test("Parse a form request", async () => {
    const request = new Request("https://example.org/login", {
        method: "POST",
        body: new URLSearchParams({ username: "alex" })
    });
    const form = await request.formData();
    assert.equal(form.get("username"), "alex");
});
