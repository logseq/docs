---
title: "Test a graph transformation on a copy"
description: "Use an export to inspect how tags, properties and nested blocks fit together."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Test a graph transformation on a copy

## Start with a small example

Create a page containing a tag, a property and a child block. Open **… → Export page → EDN**. Compare the export with the outline. Build EDN represents the data as maps and collections, including relationships that plain Markdown can omit.

For several matching items, use **Export EDN** in a filtered [table view](https://docs.logseq.com/db/practice/views/). This copies the results to your clipboard. Inspect the selection before you process it. Keep identifiers intact when you mean to preserve references.

## Test the round trip

For a whole graph, choose **Export graph → EDN** and save the file. [Import the saved EDN](https://docs.logseq.com/db/manage/import/) under a different graph name. Compare the child order, tag membership and one property value. An EDN export doesn’t include attachment files. Keep a [ZIP backup](https://docs.logseq.com/db/manage/backup/) as well.

For programmatic work, check the [nbb-logseq project](https://github.com/logseq/nbb-logseq) for supported DB versions or use the [CLI](https://docs.logseq.com/db/tools/cli/). Run a script against a disposable copy and inspect the result before touching a working graph.

Source: https://docs.logseq.com/db/tools/scripts/index.mdx
