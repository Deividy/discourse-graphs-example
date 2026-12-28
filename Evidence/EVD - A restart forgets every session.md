---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bec1-f8b9-78b8-a036-3df0ab4a2de0
codeReferences:
  - src/session.js#L1-L1
---

## What happened

The sessions are only in memory. We loaded the file again, as a restart does,
and the same token opened nothing.

## How to check it

`npm test` runs it in `test/session.test.js`.

## What it does not show

How many days a real server stays up between two deploys.

`src/session.js#L1-L1` `sessions`

```javascript
const sessions = new Map();
```
