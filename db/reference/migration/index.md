---
title: "Move a file graph into a DB graph"
description: "Use a small set of known notes to check the conversion before you switch."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Move a file graph into a DB graph

## Pick five checks

In the old graph, find a page with a backlink, an open task, a property with several values, a PDF and a query with a known result. Write down their names and the query count. Keep a copy of the whole folder, including its assets.

## Convert the folder

Choose **… → Import → Notes folder** and select the root of the file graph. Use a fresh graph name. If the importer offers tag options, try them on a copy.

- **All tags** works well when your old tags name types such as **Book**. Choosing **specific tags** lets you keep broad topics as page references.
- A field such as `type` can supply additional tags. A parent field can supply the relationship between a tag and its parent. Inspect the values before enabling either conversion.
- Removing inline tags changes the visible wording. Keep them if you used tags in sentences.

![The Notes folder importer appears above the separate options for app exports and backups.](https://docs.logseq.com/db/media/import.webp)

## Compare the result

Look up all five checks in the new graph. Check that an inferred **Number** property holds a quantity, especially if your old notes include IDs with leading zeros. Open the PDF from a block and follow a reference in both directions.

Inspect blocks containing multiple queries, embeds or quotes. A conversion can keep only one structured item in a block. Split the originals into separate blocks in a copy of the folder, then repeat the import into another new graph. Do the same for multiple code snippets if the importer can’t split them for you.

Source: https://docs.logseq.com/db/reference/migration/index.mdx
