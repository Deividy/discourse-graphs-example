# discourse-graphs-example

A small and real discourse graph, to open in **Neovim** or in **Obsidian**.
Same notes, same relations, same canvas.

I was making [pitjob](https://github.com/umpordez/pitjob), a program that
reads the job posts for you, and two questions kept coming back: which posts
are worth reading? And how do I not lose what I learned on the way?

Well, here they are, with everything I found. Nothing is made up: each
evidence has the commit it came from, and some have code you can run :)

```mermaid
flowchart LR
  e1[EVD: pages that still open say the job is closed] -->|supports| c1
  e2[EVD: InHire answers with a page for a job that is gone] -->|supports| c1
  e3[EVD: published in July, counted as from April] -->|supports| c2
  e4[EVD: one known skill scored less than none] -->|opposes| c3
  e5[EVD: Fullstack and Full Stack were different words] -->|opposes| c3
  e6[EVD: same kind of place, a no and a go] -->|supports| c4
  e7[EVD: 3 of 96 passed because of the title] -->|supports| c4
  e8[EVD: only commits that say why gave these back] -->|supports| c5
  c1[CLM: a page that opens is not an open job] -->|informs| q1
  c2[CLM: the date can be the wrong date] -->|informs| q1
  c3[CLM: counting shared skills is enough] -->|informs| q1
  c4[CLM: the place is a hint, not a rule] -->|informs| q1
  c5[CLM: a finding survives when the why is written] -->|informs| q2
  q1{{QUE: which job posts are worth reading}}
  q2{{QUE: how do I keep what I learned}}
```

## Open it

```sh
git clone https://github.com/Deividy/discourse-graphs-example.git
cd discourse-graphs-example
```

**Neovim 0.11+**, with
[discourse-graphs.nvim](https://github.com/Deividy/discourse-graphs.nvim):

```sh
nvim src/match.js
```

See the names at the end of the lines? Those are the nodes. Run
`:DG toggle-discourse-context` to open them, and `:DG open-graph-view` to see
everything. Done :)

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
   Done :)

Now go to [Start here](./Start%20here.md): ten minutes, and you add your own
evidence.

## What is inside

| folder | what it has |
| :- | :- |
| `Questions`, `Claims`, `Evidence`, `Sources` | The nodes, one markdown file each |
| `Discourse Canvas` | The graph, drawn |
| `Notebook` | The notes where it all started |
| `src`, `test` | The code the evidence is about. `npm test` runs it, no install |
| `scripts` | What keeps the two editors in sync |
| `templates` | What a new node starts with |

## Using both editors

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

Only use one editor? Forget about this part, you don't need it.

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
