import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getUser, login, logout } from '../src/session.js';

const ONE_WEEK = 7 * 24 * 60 * 60 * 1000;

test('a token from a week ago still opens the account', t => {
    t.mock.timers.enable({ apis: ['Date'], now: 0 });
    login('laptop', 'ada');
    t.mock.timers.tick(ONE_WEEK);
    assert.equal(getUser('laptop'), 'ada');
});

test('a restart forgets every session', async () => {
    login('laptop', 'ada');
    const restarted = await import('../src/session.js?restarted');
    assert.equal(getUser('laptop'), 'ada');
    assert.equal(restarted.getUser('laptop'), null);
});

test('a logout on the laptop leaves the phone logged in', () => {
    login('laptop', 'ada');
    login('phone', 'ada');
    logout('laptop');
    assert.equal(getUser('laptop'), null);
    assert.equal(getUser('phone'), 'ada');
});
