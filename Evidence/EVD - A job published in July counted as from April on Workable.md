---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bca4-1422-7fdf-a750-67ee13b5b4f5
codeReferences:
  - src/posted-on.js#L1-L3
---

## What happened

The date we read was the one the post was created, which can be months before
it opened. A new job looked old.

## How to check it

`npm test` has a job with both dates.

## What it does not show

Whether other job sites do the same.

`src/posted-on.js#L1-L3` `postedOn`

```javascript
export function postedOn(job) {
    return job.published_on ?? job.created_at ?? null;
}
```
