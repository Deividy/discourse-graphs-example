---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bca4-145d-7be0-9bb6-79155eec4ef4
---

## What happened

This graph was made from the git log of pitjob. We counted the commits, minus
the ones that only release a version:

| days | commits | say why |
| :- | -: | -: |
| December 15 to 21, 2026 | 44 | 0 |
| December 22 to 28, 2026 | 65 | 55 |

Every evidence here that comes from pitjob is from the second row. If the
first week had findings too, the log does not have them.

## How to check it

In a clone of pitjob:

```sh
git log 888c99a --format='%cs %s%n%b'
```

## What it does not show

That the text has to be in a commit. A note next to the code would also do,
and that is what this folder tries.
