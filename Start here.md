# Start here

Ten minutes: you read a graph, then you add to it. In Neovim a command is
`:DG name`. In Obsidian it is in the command palette, with the same name.

## 1. The question

`src` is a small login. Someone found out that a token from last week still
opens the account: [[QUE - Why does a session from last week still work]].

Open it and run **toggle-discourse-context**. The panel shows three claims,
three possible answers.

## 2. The answer that was wrong

From the panel, open [[CLM - The cookie never expires]]. An evidence
**opposes** it: the cookie lasts one hour. So the claim is wrong, and it is
still here. Why? Now nobody has to look there again :)

## 3. The answer that holds

Open [[CLM - The server never forgets a session]] and then its evidence,
[[EVD - A token from a week ago still opens the account]]. It says what
happened, how to check it and what it does not show. Check it:

```sh
npm test
```

In Neovim, open `src/session.js`: the name of the evidence is at the end of
the line.

## 4. Add your own evidence

This line is a finding that is not in the graph yet. Put the cursor on it and
run **create-node-from-tag** (in Obsidian, hover the tag and click the button):

- A logout on the laptop leaves the phone logged in #evd-candidate

The proof is the last test in `test/session.test.js`. Write what happened, how
to check it, and what it does not show.

## 5. Connect it

What does it support? Make a claim, for example "Nobody can log out of every
device at once". Then open your evidence and connect it: **add-relation** in
Neovim, or the discourse context panel in Obsidian.

## 6. See it all

Open [[The whole story]] for the canvas. In Neovim, **open-graph-view** draws
every node.

## Then fix it

Save the time in `login`, check it in `getUser`, and run `npm test`. The test
of the old token fails, and so does the code quoted in the notes: they tell
you which evidence is not true anymore.

To start your own graph, delete the notes, `src` and `test`, empty the
`relations` in the two `relations.json`, and write the first question you are
tired of answering twice.
