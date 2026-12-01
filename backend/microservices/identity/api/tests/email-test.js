const test = require('node:test');
const assert = require('node:assert/strict');

const { isValidEmail } = require('../src/validation/email.js');

test("Reject short emails", () => {
    const result = isValidEmail("@gmail.com");
    assert.equal(result, false);
});