import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidEmail } from '../src/validation/email.js';

test("Reject short emails", () => {
    const result = isValidEmail("@gmail.com");
    assert.equal(result, false);
});