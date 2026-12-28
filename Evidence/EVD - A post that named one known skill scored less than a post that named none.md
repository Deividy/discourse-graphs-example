---
nodeTypeId: node_fNdaEn6T0NK6TO3kfx5YU
nodeInstanceId: 01a2bca4-1431-7cab-b502-7bab7c0c7d2c
codeReferences:
  - src/match.js#L8-L14
  - src/match.js#L16-L23
---

## What happened

A post that names no skill got 0.40. A post that names only Node.js, which I
know, got 0.33. Only good scores go to the AI, so "Backend Node.js, LATAM"
was never read.

Now what a short list does not say counts as unknown, not as missing, and the
same post gets 0.60.

## How to check it

`npm test` runs both versions: `skillScoreBefore` and `skillScore`.

## What it does not show

That the new score is right. Some jobs far from the profile now pass too, and
the AI is the one to turn them down.

`src/match.js#L8-L14` `skillScoreBefore`

```javascript
export function skillScoreBefore(asked, known) {
    if (!asked.length) {
        return UNSAID;
    }
    const shared = countShared(asked, known);
    return (shared / asked.length) * Math.min(1, shared / A_STACK);
}
```

`src/match.js#L16-L23` `skillScore`

```javascript
export function skillScore(asked, known) {
    if (!asked.length || asked.length >= A_STACK) {
        return skillScoreBefore(asked, known);
    }
    const said = asked.length / A_STACK;
    const matched = countShared(asked, known) / asked.length;
    return said * matched + (1 - said) * UNSAID;
}
```
