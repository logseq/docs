---
title: "Write and check a query"
description: "Test one condition at a time against a block you can find by hand."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Write and check a query

## Start with one match

Create a task that links to **Harbour sounds**. In an empty block, type `(and [[Harbour sounds]] (task todo doing))` and use `/Query` to run it. Change that task to **Done**. It should drop out of the result.

## Choose a condition

- `#Task` matches the tag and its child tags. `(tags book article)` includes either tag. `(priority a)` tests a task priority.
- `"pier"` looks for text. `[[Harbour sounds]]` finds references. `(page "Harbour sounds")` looks for blocks on that page.
- `(property rating)` checks for a value. `(property rating 4)` checks for a specific value.
- `(between -7d today)` selects a journal range. `(between created-at -7d now)` checks the creation timestamp.
- Use `and` for every condition, `or` for any and `not` to exclude a match. Remove the last clause first if the result is empty.

To look three days either side of today, try `(and #Task (between deadline -3d +3d))`. A task with only a scheduled date has no deadline to match.

## Go beyond the builder

Use **Advanced Query** for a DataScript query that joins attributes across nodes. Inspect the schema in your DB graph before adapting a query written for file graphs. Check one clause against the [query builder](https://docs.logseq.com/db/organize/queries/) before adding joins.

Set one test task to **Doing**. In a new block, choose `/Advanced Query` and enter this query.

`[:find (pull ?b [*]) :where [?b :logseq.property/status ?s] [?s :db/ident :logseq.property/status.doing]]`

The first clause finds blocks with a status. The second keeps the ones with the built-in **Doing** value. Change your test task to **Done** and check that it disappears from the results.

Try [five queries with known results](https://docs.logseq.com/db/organize/recipes/) to compare links, text matches, ratings and dates.

Find saved queries on the **Query** tag page. Their results support [view filters and sorting](https://docs.logseq.com/db/practice/views/).

[Filter a table of books · 0:16 · MP4](https://docs.logseq.com/db/media/04-live-query.mp4)

Source: https://docs.logseq.com/db/organize/syntax/index.mdx
