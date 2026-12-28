import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { test } from 'node:test';

const ROOT = join(import.meta.dirname, '..');
const RELATIONS = ['relations.json', '.discourse-graphs/relations.json'];
const OTHER_FOLDERS = ['.', 'Notebook', 'Discourse Canvas'];
const LINK = /\[\[([^\]|#]+)[^\]]*\]\]/g;
const QUOTE = /^`(.+#L\d+-L\d+)`.*\n\n```\w*\n([\s\S]*?)\n```$/gm;

const settings = JSON.parse(read('.discourse-graphs/data.json'));
const nodes = settings.nodeTypes.flatMap(type => readNotes(type.folderPath)
    .map(note => ({
        ...note,
        type,
        id: /^nodeInstanceId: (.+)$/m.exec(note.text)?.[1],
        typeId: /^nodeTypeId: (.+)$/m.exec(note.text)?.[1]
    })));

function read(path) {
    return readFileSync(join(ROOT, path), 'utf8').replaceAll('\r\n', '\n');
}

function readNotes(folder) {
    return readdirSync(join(ROOT, folder))
        .filter(name => name.endsWith('.md'))
        .map(name => ({
            title: basename(name, '.md'), text: read(join(folder, name))
        }));
}

function readRelations(path) {
    return Object.values(JSON.parse(read(path)).relations);
}

function findNode(id) {
    return nodes.find(node => node.id === id);
}

test('graph: a node is in the folder of its type and has its own id', () => {
    for (const { title, type, typeId } of nodes) {
        assert.equal(typeId, type.id, title);
        assert.ok(title.startsWith(type.format.replace('{content}', '')));
    }
    assert.equal(new Set(nodes.map(({ id }) => id)).size, nodes.length);
});

test('graph: both editors have the same relations', () => {
    const [obsidian, neovim] = RELATIONS
        .map(path => JSON.parse(read(path)).relations);
    assert.deepEqual(obsidian, neovim, 'run npm run sync');
});

test('graph: a relation connects two notes that its type can connect', () => {
    for (const { id, type, source, destination } of RELATIONS
        .flatMap(readRelations)) {
        const [from, to] = [source, destination].map(findNode);
        assert.ok(from && to, `${id} has an end that is not a note`);
        assert.ok(settings.discourseRelations.some(allowed =>
            allowed.relationshipTypeId === type
            && allowed.sourceId === from.typeId
            && allowed.destinationId === to.typeId
        ), `${from.title} -> ${to.title}`);
    }
});

test('graph: an evidence has a source and says what it does not show', () => {
    const relations = readRelations(RELATIONS[0]);
    for (const { id, title, text } of nodes
        .filter(({ type }) => type.name === 'Evidence')) {
        assert.ok(relations.some(({ source, destination }) =>
            source === id && findNode(destination).type.name === 'Source'
        ), `${title}: no source`);
        assert.match(text, /^## What it does not show\n\n[^#\s`]/m, title);
    }
});

test('graph: a source has an address or a note', () => {
    for (const { title, text } of nodes
        .filter(({ type }) => type.name === 'Source')) {
        assert.match(text, /^url: https:\/\/\S+$|\[\[.+\]\]/m, title);
    }
});

test('graph: every link goes to a note', () => {
    const notes = [...nodes, ...OTHER_FOLDERS.flatMap(readNotes)];
    const titles = notes.map(({ title }) => title);
    for (const { title, text } of notes) {
        for (const [, target] of text.matchAll(LINK)) {
            assert.ok(titles.includes(target), `${title}: ${target}`);
        }
    }
});

test('graph: the code in a note is the code in the file', () => {
    const quotes = nodes.flatMap(({ title, text }) => {
        const found = [...text.matchAll(QUOTE)];
        const listed = [...text.matchAll(/^ {2}- (.+#L\d+-L\d+)$/gm)];
        assert.deepEqual(
            found.map(([, place]) => place), listed.map(([, place]) => place),
            title
        );
        return found;
    });
    assert.ok(quotes.length);
    for (const [, place, code] of quotes) {
        const [, path, first, last] = /^(.+)#L(\d+)-L(\d+)$/.exec(place);
        const lines = read(path).split('\n').slice(first - 1, last);
        assert.equal(lines.join('\n'), code, place);
    }
});
