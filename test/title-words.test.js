import assert from 'node:assert/strict';
import { test } from 'node:test';
import { titleWords } from '../src/title-words.js';

test('both spellings of a title are the same words', () => {
    assert.deepEqual(
        titleWords('Fullstack Engineer'), titleWords('Full Stack Engineer')
    );
    assert.deepEqual(
        titleWords('NodeJS Developer'), titleWords('Node.js Developer')
    );
});
