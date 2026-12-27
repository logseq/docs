---
title: "What changes in a DB graph?"
description: "Decide what to keep in Markdown and what to check when you switch."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# What changes in a DB graph?

## Where your notes live

A file graph stores a page in a text file. A DB graph stores pages and blocks in a database. Its attachments live alongside that database. You can still write an outline, follow references and use Markdown formatting in the editor.

In a file graph you might open a page file to check the text. In a DB graph, open **Pages** or [search for a line](https://docs.logseq.com/db/start/search/). For a copy you can read in another editor, choose **… → Export graph → Markdown**. The native desktop app also offers **Markdown Mirror** under **Settings → Features** on supported local graphs.

## What to check after an import

- **Names.** A page and a block are both nodes. They can have the same title. Check the icon, tag and parent page in search before opening a result.
- **References.** The `[[` picker can find both pages and blocks. Check a note that used an old block reference.
- **Tags.** A tag can supply fields to each item that carries it. [Open its table](https://docs.logseq.com/db/organize/tags/) to check which items came across.
- **Tasks.** A task has a **Status** property. Check an unfinished task and a finished one, especially if you used a custom workflow.
- **Queries.** A query that used file graph attributes may need a new filter. Rebuild one example against a known result before converting a collection.

A Markdown export leaves out fields. Keep a [full backup](https://docs.logseq.com/db/manage/backup/) if you need to restore the graph.

Source: https://docs.logseq.com/db/reference/changes/index.mdx
