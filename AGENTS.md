# discourse-graphs-example

An example graph for Neovim and Obsidian. What it has is in
[README.md](./README.md).

- The app is made up, the evidence is not: anyone can check it here, with a
  test or by reading the code. "What it does not show" is never empty.
- The bug in `src/` is on purpose. Don't fix it: the graph is about it.
- A claim that turned out wrong stays, with the evidence that opposes it.
- Never change an id, and never commit a password.
- One file per idea: `src/` is the app the evidence is about, `scripts/` keeps
  the two editors in sync (`sync.js` is the flow, `merge.js` and `types.js` the
  rules, `json-files.js` the disk). Each has tests in `test/`.
- Code: 4 spaces, 80 columns, single quotes, early returns, no comments, no
  dependencies.
- Moved or changed code in `src/`? Update the notes that quote it.
- `npm test` checks the ids, the relations, the links, the quoted code and the
  style. The rest is on you.
- Before finishing: `npm run sync`, then `npm test`.

To add to the graph, use the `add-finding` skill, in `.agents/skills/`.
