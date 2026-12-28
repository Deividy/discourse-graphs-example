import { merge } from './merge.js';

const TYPE_KEYS = ['nodeTypes', 'relationTypes', 'discourseRelations'];

function byId(items) {
    return Object.fromEntries(items.map(item => [item.id, item]));
}

export function mergeTypes(base, settings) {
    return Object.fromEntries(TYPE_KEYS.map(key => {
        const [one, other = one] = settings.map(file => byId(file[key]));
        return [key, Object.values(merge(byId(base[key]), one, other))];
    }));
}

export function checkTypes(relations, { relationTypes }) {
    const ids = relationTypes.map(({ id }) => id);
    if (Object.values(relations).some(({ type }) => !ids.includes(type))) {
        throw new Error('A relation uses a type that is gone, nothing was '
            + 'changed. Just installed the Obsidian plugin? Give it '
            + 'the types from here, as the README says');
    }
}
