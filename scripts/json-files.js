import {
    existsSync, readFileSync, renameSync, writeFileSync
} from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const ROOT = join(import.meta.dirname, '..');

export function hasFile(path) {
    return existsSync(join(ROOT, path));
}

export function readJson(path) {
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

export function updateJson(path, current, changes) {
    const updated = { ...current, ...changes };
    if (!isDeepStrictEqual(current, updated)) {
        writeJson(path, updated);
    }
}
