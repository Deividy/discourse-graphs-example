---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bca4-1407-701a-a700-bff904e3ab1f
codeReferences:
  - src/closed.js#L18-L25
---

## What happened

The check knew a closed job only by a 404, or by being sent back to the list.
Many sites keep the page and write on it that the job is closed, so those
jobs stayed in the inbox as good ones.

## How to check it

`npm test` runs the sentences. "If this job is no longer available" does not
count, because it only supposes.

## What it does not show

How many sites do it. LinkedIn and sites that refuse programs were not read.

`src/closed.js#L18-L25` `saysClosed`

```javascript
export function saysClosed(html) {
    const text = toText(html);
    const found = [...text.matchAll(new RegExp(CLOSED, 'gi'))];
    return found.some(({ index }) => {
        const before = text.slice(Math.max(0, index - CHARS_BEFORE), index);
        return !SUPPOSING.test(before);
    });
}
```
