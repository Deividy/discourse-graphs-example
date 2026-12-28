import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toCookie } from '../src/cookie.js';

test('the cookie tells the browser to forget it after one hour', () => {
    assert.match(toCookie('abc'), /^session=abc; Max-Age=3600;/);
});
