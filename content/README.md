# Facts

One file per category: `<category-id>.txt`. Each fact is a `# <number>` line followed by six lines:

    # 1
    English title
    English paragraph 1
    English paragraph 2
    Russian title
    Russian paragraph 1
    Russian paragraph 2

Numbers are permanent: a reader's progress is stored by `<category-id>-<number>`. To drop a fact,
delete its block and never reuse the number.

`npm run facts` validates everything and rebuilds `assets/db/facts.db`.

## Writing rules

- Only well-established facts, at the level of a good Wikipedia article. If a claim is disputed or a
  popular story is doubtful, say so in the text or leave the fact out.
- No politics or wars. Other past events are fine.
- The title states the fact. The first paragraph explains it, the second adds the reason, the scale or
  a surprising detail. Two to three sentences each.
- Avoid figures that go stale (current records, prices, populations) unless they are dated.
- The Russian text is written as natural Russian, not translated word for word.
- One fact per idea: check `grep -A1 '^# ' content/<category>.txt` before adding more.
