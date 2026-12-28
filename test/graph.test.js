import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const ROOT = join(import.meta.dirname, '..');
const NODE_FOLDERS = ['Questions', 'Claims', 'Evidence', 'Sources'];
const SETTINGS = '.obsidian/plugins/discourse-graphs/data.json';

function read(path) {
    return readFileSync(join(ROOT, path), 'utf8').replaceAll('\r\n', '\n');
}

function readNotes() {
    return NODE_FOLDERS.flatMap(folder => readdirSync(join(ROOT, folder))
        .filter(name => name.endsWith('.md'))
        .map(name => read(join(folder, name))));
}

test('graph: both ends of every relation are notes', () => {
    const ids = readNotes()
        .map(note => /^nodeInstanceId: (.+)$/m.exec(note)?.[1]);
    for (const path of ['relations.json', '.discourse-graphs/relations.json']) {
        const { relations } = JSON.parse(read(path));
        for (const { id, source, destination } of Object.values(relations)) {
            assert.ok(ids.includes(source), `${path}: source of ${id}`);
            assert.ok(ids.includes(destination), `${path}: end of ${id}`);
        }
    }
});

test('graph: the code in a note is the code in the file', () => {
    const quoted = /^`(.+)#L(\d+)-L(\d+)`.*\n\n```\w*\n([\s\S]*?)\n```$/gm;
    const quotes = readNotes().flatMap(note => [...note.matchAll(quoted)]);
    assert.ok(quotes.length);
    for (const [, path, first, last, code] of quotes) {
        const lines = read(path).split('\n').slice(first - 1, last);
        assert.equal(lines.join('\n'), code, path);
    }
});

test('graph: the settings of Obsidian have no password', () => {
    assert.ok(!JSON.parse(read(SETTINGS)).spacePassword);
});
