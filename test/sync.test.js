import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
    cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync,
    writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { merge } from '../scripts/merge.js';

const ROOT = join(import.meta.dirname, '..');
const NEOVIM = '.discourse-graphs/relations.json';
const OBSIDIAN = 'relations.json';
const OBSIDIAN_SETTINGS = '.obsidian/plugins/discourse-graphs/data.json';

function copyGraph(t) {
    const folder = mkdtempSync(join(tmpdir(), 'dg-example-'));
    t.after(() => rmSync(folder, { recursive: true }));
    const paths = [
        'package.json', 'scripts', '.discourse-graphs', OBSIDIAN
    ];
    for (const path of paths) {
        cpSync(join(ROOT, path), join(folder, path), { recursive: true });
    }
    cpSync(
        join(folder, '.discourse-graphs/data.json'),
        join(folder, OBSIDIAN_SETTINGS)
    );
    cpSync(join(folder, NEOVIM), join(folder, OBSIDIAN));
    assert.equal(runSync(folder).status, 0);
    return folder;
}

function runSync(folder) {
    return spawnSync(
        process.execPath, ['scripts/sync.js'],
        { cwd: folder, encoding: 'utf8' }
    );
}

function readRelations(folder, path) {
    return JSON.parse(readFileSync(join(folder, path), 'utf8')).relations;
}

function changeRelations(folder, path, change) {
    const file = JSON.parse(readFileSync(join(folder, path), 'utf8'));
    change(file.relations);
    writeFileSync(join(folder, path), JSON.stringify(file));
}

test('merge: what each side added is kept', () => {
    assert.deepEqual(
        merge({ a: 1 }, { a: 1, b: 2 }, { a: 1, c: 3 }),
        { a: 1, b: 2, c: 3 }
    );
});

test('merge: what one side removed is removed', () => {
    assert.deepEqual(merge({ a: 1, b: 2 }, { a: 1 }, { a: 1, b: 2 }), { a: 1 });
    assert.deepEqual(merge({ a: 1, b: 2 }, { a: 1, b: 2 }, { a: 1 }), { a: 1 });
});

test('merge: a change on either side wins over the old value', () => {
    assert.deepEqual(merge({ a: 1 }, { a: 2 }, { a: 1 }), { a: 2 });
    assert.deepEqual(merge({ a: 1 }, { a: 1 }, { a: 2 }), { a: 2 });
});

test('merge: two different changes to one item stop it', () => {
    assert.throws(() => merge({ a: 1 }, { a: 2 }, { a: 3 }), /a changed/);
    assert.throws(() => merge({ a: 1 }, {}, { a: 3 }), /a changed/);
});

test('sync: a relation added in one editor and one removed in the other', t => {
    const folder = copyGraph(t);
    const [first] = Object.keys(readRelations(folder, NEOVIM));
    changeRelations(folder, NEOVIM, relations => {
        relations.added = { ...relations[first], id: 'added' };
    });
    changeRelations(folder, OBSIDIAN, relations => {
        delete relations[first];
    });

    assert.equal(runSync(folder).status, 0);

    const relations = readRelations(folder, NEOVIM);
    assert.deepEqual(relations, readRelations(folder, OBSIDIAN));
    assert.ok('added' in relations);
    assert.ok(!(first in relations));
});

test('sync: a broken file changes nothing and its text is not shown', t => {
    const folder = copyGraph(t);
    const before = readRelations(folder, OBSIDIAN);
    changeRelations(folder, NEOVIM, relations => {
        relations.added = { id: 'added' };
    });
    writeFileSync(join(folder, OBSIDIAN_SETTINGS), '{"spacePassword":"hush"');

    const { status, stderr } = runSync(folder);

    assert.equal(status, 1);
    assert.match(stderr, /data\.json is not valid JSON/);
    assert.doesNotMatch(stderr, /hush/);
    assert.deepEqual(readRelations(folder, OBSIDIAN), before);
});

test('sync: settings the Obsidian plugin made again do not replace ours', t => {
    const folder = copyGraph(t);
    const ours = join(folder, '.discourse-graphs/data.json');
    const before = readFileSync(ours, 'utf8');
    const settings = JSON.parse(before);
    for (const type of settings.relationTypes) {
        type.id = `${type.id}-new`;
    }
    writeFileSync(join(folder, OBSIDIAN_SETTINGS), JSON.stringify(settings));

    const { status, stderr } = runSync(folder);

    assert.equal(status, 1);
    assert.match(stderr, /type that is gone/);
    assert.equal(readFileSync(ours, 'utf8'), before);
});

test('sync: it runs without the Obsidian plugin installed', t => {
    const folder = copyGraph(t);
    rmSync(join(folder, OBSIDIAN_SETTINGS));
    assert.equal(runSync(folder).status, 0);
    assert.ok(!existsSync(join(folder, OBSIDIAN_SETTINGS)));
});

test('sync: it also runs from a folder that is a link', t => {
    const folder = copyGraph(t);
    const link = `${folder}-link`;
    symlinkSync(folder, link, 'junction');
    t.after(() => rmSync(link));
    assert.match(runSync(link).stdout, /In sync/);
});
