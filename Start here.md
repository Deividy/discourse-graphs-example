# Start here

Ten minutes: you read a graph, then you add to it. In Neovim a command is
`:DG name`. In Obsidian it is in the command palette, with the same name.

## 1. Read one claim

Open [[CLM - Counting shared skills is enough to pick jobs]] and run
**toggle-discourse-context**. The panel shows that two pieces of evidence
**oppose** it. So the claim is wrong, and it is still here. Why? Now nobody has
to try it again :)

## 2. Go to the proof

From the panel, open
[[EVD - A post that named one known skill scored less than a post that named none]].
It says what happened, how to check it and what it does not show. Check it:

```sh
npm test
```

In Neovim, open `src/match.js`: the name of the evidence is at the end of the
line.

## 3. Add your own evidence

This line is a finding that is not in the graph yet. Put the cursor on it and
run **create-node-from-tag** (in Obsidian, hover the tag and click the button):

- One long answer took 84 seconds and five short ones at the same time took 31 #evd-candidate

It comes from [this commit](https://github.com/umpordez/pitjob/commit/bedee8d),
where an AI writes the practice of a job interview.

## 4. Connect it

What does it support? Make a claim, for example "Asking for small parts at the
same time is faster than asking for everything". Then open your evidence and
connect it: **add-relation** in Neovim, or the discourse context panel in
Obsidian.

Now the honest part, in "What it does not show": it was one job, tested once,
and the five parts read more tokens.

## 5. See it all

Open [[The whole story]] for the canvas. In Neovim, **open-graph-view** draws
every node.

## Then make it yours

Delete the notes, `src` and `test`, empty the `relations` in the two
`relations.json`, and write the first question you are tired of answering
twice.
