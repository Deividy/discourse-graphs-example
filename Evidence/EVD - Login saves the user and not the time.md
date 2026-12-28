---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bec1-f8ab-745d-b668-ff9c1b0f5a08
codeReferences:
  - src/session.js#L3-L5
---

## What happened

A session is only `{ user }`. Nothing says when it started, so nothing can
tell that it is old.

## How to check it

Read the function below, it is one line.

## What it does not show

That the time is the only thing missing: something would also have to look at
it.

`src/session.js#L3-L5` `login`

```javascript
export function login(token, user) {
    sessions.set(token, { user });
}
```
