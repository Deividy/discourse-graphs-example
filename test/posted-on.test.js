import assert from 'node:assert/strict';
import { test } from 'node:test';
import { postedOn } from '../src/posted-on.js';

test('a job is as old as when it was published', () => {
    const job = { created_at: '2026-04-17', published_on: '2026-07-10' };
    assert.equal(postedOn(job), '2026-07-10');
});

test('the creation date is used only when there is no other', () => {
    assert.equal(postedOn({ created_at: '2026-04-17' }), '2026-04-17');
    assert.equal(postedOn({}), null);
});
