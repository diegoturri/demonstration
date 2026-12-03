import test from "node:test";
import assert from "node:assert/strict";

const { isValidPassword } = require(
    "../src/validation/password"
);

test("Rejects short passwords", () => {
    const result = isValidPassword("abc");

    assert.equal(result, false);
});

test("Accepts valid passwords", () => {
    const result = isValidPassword("myLongPassword123");

    assert.equal(result, true);
});