const A_STACK = 3;
const UNSAID = 0.4;

function countShared(asked, known) {
    return asked.filter(skill => known.includes(skill)).length;
}

export function skillScoreBefore(asked, known) {
    if (!asked.length) {
        return UNSAID;
    }
    const shared = countShared(asked, known);
    return (shared / asked.length) * Math.min(1, shared / A_STACK);
}

export function skillScore(asked, known) {
    if (!asked.length || asked.length >= A_STACK) {
        return skillScoreBefore(asked, known);
    }
    const said = asked.length / A_STACK;
    const matched = countShared(asked, known) / asked.length;
    return said * matched + (1 - said) * UNSAID;
}

export function titleWords(title) {
    return title.toLowerCase()
        .replace(/\bfull-?stack\b/g, 'full stack')
        .replace(/\bnode\s?js\b/g, 'node.js')
        .split(/\s+/);
}
