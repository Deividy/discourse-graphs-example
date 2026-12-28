---
name: add-finding
description: Adds a question, claim, evidence or source to this graph and connects it. Use when asked to record a finding, turn a commit or a test into evidence, or link two nodes.
---

# Add a finding

Close Neovim and Obsidian first: they write to the same files.

1. Search `Questions`, `Claims`, `Evidence` and `Sources`. If the node is
   there, connect it and don't write another.
2. Read the source yourself. An evidence says what was seen, a claim says
   what you think of it. If you can't open the source, stop and say so.
3. Copy a node of the same type. Keep its `nodeTypeId` and headings, write a
   new `nodeInstanceId` with `node -p "crypto.randomUUID()"`. The title is one
   sentence, without `* " \ / < > : | ? # ^ [ ]`.
4. Add the relation to `.discourse-graphs/relations.json`, shaped like the
   ones there. `type` is an id of `relationTypes` in `data.json`, and
   `discourseRelations` says which types of node it can connect:

| from | relation | to |
| :- | :- | :- |
| Evidence | supports, opposes | Claim |
| Evidence, Claim | informs | Question |
| Evidence, Claim | derived from | Source |

5. Run `npm run sync` and `npm test`.
