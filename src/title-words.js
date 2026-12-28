export function titleWords(title) {
    return title.toLowerCase()
        .replace(/\bfull-?stack\b/g, 'full stack')
        .replace(/\bnode\s?js\b/g, 'node.js')
        .split(/\s+/);
}
