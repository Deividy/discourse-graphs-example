---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bca4-143b-78f6-8326-e7d37b5eeec5
codeReferences:
  - src/title-words.js#L1-L6
---

## What happened

"Fullstack" and "NodeJS" in a title did not count as "Full Stack" and
"Node.js", so a job with a title from my profile could lose points.

## How to check it

`npm test` compares both spellings.

## What it does not show

Every other spelling. These two are the ones we found.

`src/title-words.js#L1-L6` `titleWords`

```javascript
export function titleWords(title) {
    return title.toLowerCase()
        .replace(/\bfull-?stack\b/g, 'full stack')
        .replace(/\bnode\s?js\b/g, 'node.js')
        .split(/\s+/);
}
```
