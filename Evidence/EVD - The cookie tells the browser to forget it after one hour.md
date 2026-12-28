---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bec1-f8a4-71f4-be31-95efb7401318
codeReferences:
  - src/cookie.js#L3-L5
---

## What happened

The cookie leaves the server with `Max-Age=3600`, which is one hour.

## How to check it

`npm test` runs `test/cookie.test.js`.

## What it does not show

What happens to a token that was copied out of the browser.

`src/cookie.js#L3-L5` `toCookie`

```javascript
export function toCookie(token) {
    return `session=${token}; Max-Age=${ONE_HOUR}; HttpOnly; Secure`;
}
```
