import {
    existsSync, readFileSync, renameSync, writeFileSync
} from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { merge } from './merge.js';

const ROOT = join(import.meta.dirname, '..');
const LAST_SYNC = '.discourse-graphs/last-sync.json';
const RELATIONS = ['.discourse-graphs/relations.json', 'relations.json'];
const SETTINGS = [
    '.discourse-graphs/data.json',
    '.obsidian/plugins/discourse-graphs/data.json'
];
const TYPE_KEYS = ['nodeTypes', 'relationTypes', 'discourseRelations'];

function readJson(path) {
    const text = readFileSync(join(ROOT, path), 'utf8');
    try {
        return JSON.parse(text);
    } catch {
        throw new Error(`${path} is not valid JSON, nothing was changed`);
    }
}

function writeJson(path, content) {
    const target = join(ROOT, path);
    writeFileSync(`${target}.tmp`, JSON.stringify(content, null, 2));
    renameSync(`${target}.tmp`, target);
}

function updateJson(path, current, changes) {
    const updated = { ...current, ...changes };
    if (!isDeepStrictEqual(current, updated)) {
        writeJson(path, updated);
    }
}

function byId(items) {
    return Object.fromEntries(items.map(item => [item.id, item]));
}

function mergeTypes(base, settings) {
    return Object.fromEntries(TYPE_KEYS.map(key => {
        const [one, other = one] = settings.map(file => byId(file[key]));
        return [key, Object.values(merge(byId(base[key]), one, other))];
    }));
}

function checkTypes(relations, { relationTypes }) {
    const ids = relationTypes.map(({ id }) => id);
    if (Object.values(relations).some(({ type }) => !ids.includes(type))) {
        throw new Error('A relation uses a type that is gone, nothing was '
            + 'changed. Just installed the Obsidian plugin? Give it '
            + 'the types from here, as the README says');
    }
}

function sync() {
    const base = readJson(LAST_SYNC);
    const relationFiles = RELATIONS.map(readJson);
    const settingPaths = SETTINGS.filter(path => existsSync(join(ROOT, path)));
    const settings = settingPaths.map(readJson);

    const relations = merge(
        base.relations, ...relationFiles.map(file => file.relations)
    );
    const types = mergeTypes(base, settings);
    checkTypes(relations, types);

    RELATIONS.forEach((path, index) => {
        updateJson(path, relationFiles[index], { relations });
    });
    settingPaths.forEach((path, index) => {
        updateJson(path, settings[index], types);
    });
    updateJson(LAST_SYNC, base, { relations, ...types });
    console.log(`In sync: ${Object.keys(relations).length} relations`);
}

sync();
