---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bca4-1412-7d66-a75b-4cb8e00c4186
---

## What happened

The page opens the same for a job that is gone: it comes empty, and a script
fills it in. Reading its text found nothing wrong. The public API that the
page uses is the one that says "Job page not found".

## How to check it

The last test in `test/closed.test.js` shows why reading the text of an empty
page cannot tell.

## What it does not show

Companies that use InHire on their own domain were left out.
