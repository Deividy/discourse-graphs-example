import { hasFile, readJson, updateJson } from './json-files.js';
import { merge } from './merge.js';
import { checkTypes, mergeTypes } from './types.js';

const LAST_SYNC = '.discourse-graphs/last-sync.json';
const RELATIONS = ['.discourse-graphs/relations.json', 'relations.json'];
const SETTINGS = [
    '.discourse-graphs/data.json',
    '.obsidian/plugins/discourse-graphs/data.json'
];

function sync() {
    const base = readJson(LAST_SYNC);
    const relationFiles = RELATIONS.map(readJson);
    const settingPaths = SETTINGS.filter(hasFile);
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
