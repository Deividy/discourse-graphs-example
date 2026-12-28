const CLOSED = [
    'no longer accepting (?:new )?applications',
    '(?:this|the) (?:job|position|vacancy|role)(?: listing| posting)?'
        + ' (?:has expired|is closed|no longer exists'
        + '|has been (?:closed|filled|removed)'
        + '|is no longer (?:available|active|open))'
].join('|');
const SUPPOSING = /\b(?:if|when|once|until|unless|after|whether)\b[^.!?]*$/i;
const CHARS_BEFORE = 100;

function toText(html) {
    return html
        .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ');
}

export function saysClosed(html) {
    const text = toText(html);
    const found = [...text.matchAll(new RegExp(CLOSED, 'gi'))];
    return found.some(({ index }) => {
        const before = text.slice(Math.max(0, index - CHARS_BEFORE), index);
        return !SUPPOSING.test(before);
    });
}
