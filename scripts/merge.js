import { isDeepStrictEqual } from 'node:util';

function pick(base, one, other, id) {
    if (isDeepStrictEqual(one, other) || isDeepStrictEqual(other, base)) {
        return one;
    }
    if (isDeepStrictEqual(one, base)) {
        return other;
    }
    throw new Error(`${id} changed on both sides: make them equal first`);
}

export function merge(base, one, other) {
    const [before, left, right] = [base, one, other]
        .map(items => new Map(Object.entries(items)));
    const ids = new Set([...left.keys(), ...right.keys()]);

    return Object.fromEntries([...ids]
        .map(id => [
            id, pick(before.get(id), left.get(id), right.get(id), id)
        ])
        .filter(([, item]) => item !== undefined));
}
