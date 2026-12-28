import assert from 'node:assert/strict';
import { test } from 'node:test';
import { skillScore, skillScoreBefore, titleWords } from '../src/match.js';

const KNOWN = ['Node.js', 'React', 'PostgreSQL'];

test('before: naming one known skill scored less than naming none', () => {
    assert.equal(skillScoreBefore([], KNOWN).toFixed(2), '0.40');
    assert.equal(skillScoreBefore(['Node.js'], KNOWN).toFixed(2), '0.33');
});

test('after: naming one known skill scores more than naming none', () => {
    assert.equal(skillScore([], KNOWN).toFixed(2), '0.40');
    assert.equal(skillScore(['Node.js'], KNOWN).toFixed(2), '0.60');
});

test('both spellings of a title are the same words', () => {
    assert.deepEqual(
        titleWords('Fullstack Engineer'), titleWords('Full Stack Engineer')
    );
    assert.deepEqual(
        titleWords('NodeJS Developer'), titleWords('Node.js Developer')
    );
});
