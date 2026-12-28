# discourse-graphs-example

A folder of notes that keeps **why** you believe something, next to the code
that proves it. Open it in **Neovim** or in **Obsidian** and look around.

It has four kinds of note:

| note | what it is | one from here |
| :- | :- | :- |
| **Question** | What you want to know | Why does a session from last week still work? |
| **Claim** | What you think the answer is | The cookie never expires |
| **Evidence** | What you saw happen | The cookie says one hour |
| **Source** | Where you saw it | The code, and the docs of `Set-Cookie` |

And the notes are connected:

```mermaid
flowchart LR
  e1[Evidence: the cookie says one hour] -->|opposes| c1
  e2[Evidence: login does not save the time] -->|supports| c2
  e3[Evidence: a token from a week ago still works] -->|supports| c2
  c1[Claim: the cookie never expires] -->|informs| q
  c2[Claim: the server never forgets a session] -->|informs| q
  q{{Question: why does a session from last week still work?}}
```

The first guess was the cookie, and it was wrong. It stays in the graph with
the evidence against it, so two months from now nobody has to look there
again.

The app is a tiny login with a bug left there on purpose. The proof is real:
run `npm test` and see it happen.

## Open it

```sh
git clone https://github.com/Deividy/discourse-graphs-example.git
cd discourse-graphs-example
```

**Neovim 0.11+**, with
[discourse-graphs.nvim](https://github.com/Deividy/discourse-graphs.nvim):

```sh
nvim src/session.js
```

The name at the end of a line is the evidence about that code. Run
`:DG toggle-discourse-context` to open it, and `:DG open-graph-view` to see
all the notes.

**Obsidian**, with the
[Discourse Graph plugin](https://community.obsidian.md/plugins/discourse-graphs):

1. Open this folder as a vault.
2. In Community plugins, install and enable Datacore, then Discourse Graph.
3. The plugin starts with its own types, and the notes need the ones from
   here. Quit Obsidian (Cmd+Q on a Mac), copy them and open it again:

   ```sh
   cp .discourse-graphs/data.json .obsidian/plugins/discourse-graphs/data.json
   ```

4. Open `Discourse Canvas/The whole story` and press Shift+1 to see it all.

Then go to [Start here](./Start%20here.md): in ten minutes you read one
claim, check its proof and add your own evidence.

## What is inside

| folder | what it has |
| :- | :- |
| `Questions`, `Claims`, `Evidence`, `Sources` | The notes above, one markdown file each |
| `Discourse Canvas` | The graph, drawn |
| `src`, `test` | The login with the bug, and the tests that show it. `npm test` runs them, no install |
| `scripts` | What keeps the two editors in sync |
| `templates` | What a new node starts with |

## Using both editors

Only use one? Skip this part.

The notes and the canvas are the same files. The relations and the types are
not, each plugin keeps its own copy:

| | Neovim | Obsidian |
| :- | :- | :- |
| relations | `.discourse-graphs/relations.json` | `relations.json` |
| types | `.discourse-graphs/data.json` | `.obsidian/plugins/discourse-graphs/data.json` |

After you change relations or types in one editor, close both and run:

```sh
npm run sync
```

It joins what each side added and removes what one side removed. When both
changed the same thing it stops, says which one and changes nothing. It needs
Node.js 20.11 or newer.

## Playing around

Break it, that is what it is for. Git ignores your Obsidian plugins and
settings, and the new canvases and tables you create. Obsidian saves where
your screen was inside the canvas, so git shows it as changed: no problem.

To put everything that was here back as it was (it throws away what you
changed in these files):

```sh
git restore .
```

## Credits

[Discourse Graphs](https://discoursegraphs.com) is the work of the Discourse
Graphs team. This example and discourse-graphs.nvim are independent and
unofficial. MIT license.
