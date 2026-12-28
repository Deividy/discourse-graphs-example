---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bec1-f8b2-71b5-a571-33b3b9a9ae02
codeReferences:
  - src/session.js#L7-L9
---

## What happened

We logged in, moved the clock one week and asked who the user was. The answer
was the same as on the first day.

## How to check it

`npm test` runs it in `test/session.test.js`, with a fake clock.

## What it does not show

Where the token leaked from. That is another question.

`src/session.js#L7-L9` `getUser`

```javascript
export function getUser(token) {
    return sessions.get(token)?.user ?? null;
}
```
