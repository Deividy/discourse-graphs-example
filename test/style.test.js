import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const ROOT = join(import.meta.dirname, '..');
const MAX_COLUMNS = 80;

function findLines(isWrong) {
    return ['src', 'scripts', 'test'].flatMap(folder =>
        readdirSync(join(ROOT, folder)).flatMap(name =>
            readFileSync(join(ROOT, folder, name), 'utf8')
                .split(/\r?\n/)
                .flatMap((line, index) => isWrong(line)
                    ? [`${folder}/${name}:${index + 1}`]
                    : [])));
}

test('style: lines have at most 80 columns', () => {
    assert.deepEqual(findLines(line => line.length > MAX_COLUMNS), []);
});

test('style: the code has no comments', () => {
    assert.deepEqual(findLines(line => /^\s*(\/\/|\/\*)/.test(line)), []);
});

test('style: indentation is 4 spaces', () => {
    const isWrong = line => /^ *\t/.test(line)
        || /^ */.exec(line)[0].length % 4 !== 0;
    assert.deepEqual(findLines(isWrong), []);
});
